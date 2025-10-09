// const amqp = require("amqplib");
// const pool = require("../config/dbPool");
// const { bulkIndexContacts, bulkIndexCompanies } = require("../services/esSync");
// const redisClient = require("../config/redis");
// const pLimit = require("p-limit");

// const CONCURRENCY_LIMIT = 5;
// const limit = pLimit(CONCURRENCY_LIMIT);
// const CHUNK_SIZE = 5000;

// async function processBatch(tableName, batch, bulkIndexFn, userId) {
//   if (!batch.length) return 0;

//   const cols = Object.keys(batch[0]);
//   const placeholders = "(" + cols.map(() => "?").join(",") + ")";
//   const values = batch.flatMap(obj => Object.values(obj));

//   const [result] = await pool.query(
//     `INSERT IGNORE INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
//     values
//   );

//   const insertedCount = result.affectedRows;

//   if (insertedCount > 0) {
//     const [insertedRows] = await pool.query(
//       `SELECT * FROM ${tableName} ORDER BY id DESC LIMIT ?`,
//       [insertedCount]
//     );

//     const tasks = [];
//     for (let i = 0; i < insertedRows.length; i += CHUNK_SIZE) {
//       const chunk = insertedRows.slice(i, i + CHUNK_SIZE);
//       tasks.push(limit(() => bulkIndexFn(chunk)));
//     }
//     await Promise.all(tasks);

//     // Update Redis
//     if (userId) await redisClient.incrby(`upload_progress:${userId}:${tableName}`, insertedCount);
//   }

//   return insertedCount;
// }

// // Consume queue
// async function startWorker() {
//   const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
//   const channel = await conn.createChannel();
//   await channel.assertQueue("csv_upload_queue", { durable: true });
//   channel.prefetch(1);

//   console.log("📥 CSV Worker waiting for messages...");

//   channel.consume("csv_upload_queue", async msg => {
//     if (msg !== null) {
//       const { tableName, batch, userId } = JSON.parse(msg.content.toString());
//       try {
//         if (tableName === "contacts") {
//           await processBatch("contacts", batch, bulkIndexContacts, userId);
//         } else if (tableName === "companies") {
//           await processBatch("companies", batch, bulkIndexCompanies, userId);
//         }
//         channel.ack(msg);
//       } catch (err) {
//         console.error("Worker batch error:", err);
//         channel.nack(msg, false, true); // retry
//       }
//     }
//   });
// }

// startWorker().catch(console.error);


/*
  workers/csvWorker.js
  -----------------------------------------------------------
  Combined worker that handles:
   1. CSV Upload Jobs  (csv_upload_queue)
   2. CSV Export Jobs  (csv_export_queue)

  ✅ Uses RabbitMQ (amqplib)
  ✅ Uses MySQL pool + Redis client
  ✅ Streams large exports using fast-csv
  ✅ Compatible with bulkIndexContacts / bulkIndexCompanies
  ✅ Writes exports to /exports/user_<userId>/...
  ✅ Tracks upload & export progress in Redis
*/
// workers/exportWorker.js
require('dotenv').config();
const amqp = require('amqplib');
const fs = require('fs');
const path = require('path');
const csv = require('fast-csv');
const pool = require('../config/dbPool');
const redisClient = require('../config/redis');

// ---------------- CONFIG ---------------- //
const EXPORT_QUEUE = 'csv_export_queue';
const EXPORTS_ROOT = process.env.EXPORTS_ROOT || path.join(process.cwd(), 'exports');
const EXPORT_CHUNK_SIZE = parseInt(process.env.EXPORT_CHUNK_SIZE || '1000', 10);

if (!fs.existsSync(EXPORTS_ROOT)) fs.mkdirSync(EXPORTS_ROOT, { recursive: true });

// ---------------- UTILITIES ---------------- //
function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
}

function makeExportPath(userId, exportId, tableName, exportName) {
  const userDir = path.join(EXPORTS_ROOT, `user_${userId}`);
  if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });
  const safeName = (exportName || tableName).replace(/[^a-zA-Z0-9-_\. ]/g, '_').slice(0, 200);
  return path.join(userDir, `${exportId}_${tableName}_${safeName}_${Date.now()}.csv`);
}

async function getTableColumns(tableName, excludedCols = ['row_hash','password_hash','internal_notes','created_at','updated_at']) {
  const [columns] = await pool.query(`SHOW COLUMNS FROM \`${tableName}\``);
  return columns.map(c => c.Field).filter(c => !excludedCols.includes(c));
}

async function updateRedisProgress(userId, exportId, processed, total) {
  const key = `export_progress:${userId}:${exportId}`;
  const percent = total > 0 ? Math.round((processed / total) * 100) : 0;
  await redisClient.hset(key, 'processed', processed, 'total', total, 'progress', percent);
  await redisClient.expire(key, 86400);
}

async function appendExportLog(exportId, eventType, message) {
  try {
    await pool.query('INSERT INTO export_logs (export_id, event_type, message) VALUES (?, ?, ?)', [exportId, eventType, message]);
  } catch (err) {
    console.warn('[ExportWorker] Failed to insert export_log', err);
  }
}

// ---------------- EXPORT PROCESS ---------------- //
async function processExportJob(job) {
  const { exportId, userId, recordType, exportName } = job;
  console.log(`[ExportWorker] Start exportId=${exportId} userId=${userId} table=${recordType}`);

  const conn = await pool.getConnection();
  let filePath = null;

  try {
    await conn.query('UPDATE exports SET status=? WHERE id=?', ['processing', exportId]);
    await appendExportLog(exportId, 'started', 'Export started');

    // Fetch all IDs for this export
    const [rowsIds] = await conn.query('SELECT record_id FROM export_items WHERE export_id=?', [exportId]);
    const recordIds = rowsIds.map(r => r.record_id);
    if (!recordIds.length) throw new Error('No records to export');

    const selectedCols = await getTableColumns(recordType);
    const columnSql = selectedCols.map(c => `\`${c}\``).join(',');

    filePath = makeExportPath(userId, exportId, recordType, exportName);
    const writeStream = fs.createWriteStream(filePath);
    const csvStream = csv.format({ headers: selectedCols });
    csvStream.pipe(writeStream);

    const idChunks = chunkArray(recordIds, EXPORT_CHUNK_SIZE);
    let processed = 0;
    const total = recordIds.length;

    for (const chunk of idChunks) {
      const placeholders = chunk.map(() => '?').join(',');
      const sql = `SELECT ${columnSql} FROM \`${recordType}\` WHERE id IN (${placeholders})`;
      const [rows] = await conn.query(sql, chunk);

      for (const r of rows) {
        const outRow = {};
        for (const col of selectedCols) outRow[col] = r[col] != null ? r[col] : '';
        csvStream.write(outRow);
        processed++;
      }

      await conn.query('UPDATE exports SET processed_records=? WHERE id=?', [processed, exportId]);
      await updateRedisProgress(userId, exportId, processed, total);
    }

    csvStream.end();
    await new Promise((resolve, reject) => writeStream.on('finish', resolve).on('error', reject));

    await conn.query('UPDATE exports SET status=?, file_path=?, processed_records=? WHERE id=?', ['completed', filePath, processed, exportId]);
    await appendExportLog(exportId, 'completed', `Exported ${processed} rows`);
    await updateRedisProgress(userId, exportId, processed, total);

    console.log(`[ExportWorker] Completed exportId=${exportId}`);
  } catch (err) {
    console.error('[ExportWorker] Failed export', exportId, err);
    await conn.query('UPDATE exports SET status=? WHERE id=?', ['failed', exportId]);
    await appendExportLog(exportId, 'failed', String(err));
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } finally {
    conn.release();
  }
}

// ---------------- RABBITMQ WORKER ---------------- //
async function startWorker() {
  try {
    const conn = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
    const channel = await conn.createChannel();
    await channel.assertQueue(EXPORT_QUEUE, { durable: true });
    channel.prefetch(1);

    console.log(`🚀 Export worker listening on queue: ${EXPORT_QUEUE}`);

    channel.consume(EXPORT_QUEUE, async msg => {
      if (!msg) return;
      try {
        const job = JSON.parse(msg.content.toString());
        await processExportJob(job);
        channel.ack(msg);
      } catch (err) {
        console.error('[ExportWorker] Error processing job', err);
        channel.nack(msg, false, false);
      }
    }, { noAck: false });

    // Graceful shutdown
    process.once('SIGINT', async () => { await channel.close(); await conn.close(); process.exit(0); });
    process.once('SIGTERM', async () => { await channel.close(); await conn.close(); process.exit(0); });
  } catch (err) {
    console.error('[ExportWorker] Fatal error:', err);
    process.exit(1);
  }
}

startWorker();





// // workers/csvUploadWorker.js
// require("dotenv").config();
// const amqp = require("amqplib");
// const pool = require("../config/dbPool");
// const redisClient = require("../config/redis");
// const {
//   bulkIndexContacts,
//   bulkIndexCompanies
// } = require("../services/esSync");

// const QUEUE_NAME = "csv_upload_queue";
// const BATCH_SIZE = 5000;

// async function processBatch(tableName, batch, userId) {
//   if (!batch.length) return 0;

//   const cols = Object.keys(batch[0]);
//   const placeholders = "(" + cols.map(() => "?").join(",") + ")";
//   const values = batch.flatMap(obj => Object.values(obj));

//   try {
//     const [result] = await pool.query(
//       `INSERT IGNORE INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
//       values
//     );
//     const insertedCount = result.affectedRows;

//     // Update Redis progress
//     const redisKey = `upload_progress:${userId}:${tableName}`;
//     await redisClient.incrby(redisKey, insertedCount);

//     // Fetch inserted rows for ES indexing
//     if (insertedCount > 0) {
//       const [insertedRows] = await pool.query(
//         `SELECT * FROM ${tableName} ORDER BY id DESC LIMIT ?`,
//         [insertedCount]
//       );

//       if (tableName === "contacts") {
//         await bulkIndexContacts(insertedRows);
//       } else if (tableName === "companies") {
//         await bulkIndexCompanies(insertedRows);
//       }
//     }

//     return insertedCount;
//   } catch (err) {
//     console.error(`[Worker] Failed batch insert for ${tableName}`, err);
//     return 0;
//   }
// }

// async function startWorker() {
//   try {
//     const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
//     const channel = await conn.createChannel();
//     await channel.assertQueue(QUEUE_NAME, { durable: true });
//     channel.prefetch(1);

//     console.log(`🚀 Worker listening on queue: ${QUEUE_NAME}`);

//     channel.consume(
//       QUEUE_NAME,
//       async msg => {
//         if (!msg) return;

//         try {
//           const { tableName, batch, userId } = JSON.parse(msg.content.toString());
//           console.log(`[Worker] Processing batch (${batch.length}) for ${tableName}`);
//           await processBatch(tableName, batch, userId);
//           channel.ack(msg);
//         } catch (err) {
//           console.error("[Worker] Error processing message", err);
//           channel.nack(msg, false, true); // requeue
//         }
//       },
//       { noAck: false }
//     );
//   } catch (err) {
//     console.error("[Worker] Failed to start", err);
//     process.exit(1);
//   }
// }

// startWorker();
