require('dotenv').config();
const amqp = require('amqplib');
const fs = require('fs');
const path = require('path');
const csv = require('fast-csv');
const pool = require('../config/dbPool');
const redisClient = require('../config/redis');
const { buildPeopleFilters, buildCompanyFilters } = require('../utils/filterBuilder');

// ---------------- CONFIG ---------------- //
const EXPORT_QUEUE = 'csv_export_queue';
const EXPORTS_ROOT = process.env.EXPORTS_ROOT || path.join(process.cwd(), 'exports');
const EXPORT_CHUNK_SIZE = parseInt(process.env.EXPORT_CHUNK_SIZE || '1000', 10);
const MAX_EXPORT_ROWS = parseInt(process.env.MAX_EXPORT_ROWS || '25000', 10);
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

async function getTableColumns(tableName, excludedCols = ['row_hash', 'password_hash', 'internal_notes', 'created_at', 'updated_at']) {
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
    await pool.query('INSERT INTO export_logs (export_id, event_type, message, created_at) VALUES (?, ?, ?, NOW())', [exportId, eventType, message]);
  } catch (err) {
    console.warn('[ExportWorker] Failed to insert export_log', err);
  }
}

async function updateActivityLog(exportId, userId, eventType, status, fileName, filePath, totalRecords = null) {
  try {
    await pool.query(
      `INSERT INTO activity_logs 
        (user_id, related_id, related_type, event_type, status, file_name, file_path, total_records, started_at, completed_at, created_at)
       VALUES (?, ?, 'export', ?, ?, ?, ?, ?, NOW(), NOW(), NOW())`,
      [userId, exportId, eventType, status, fileName, filePath, totalRecords]
    );
  } catch (err) {
    console.warn('[ExportWorker] Failed to insert activity_log', err);
  }
}

async function processExportJob(job) {
  const { exportId, userId, record_type, exportName, mode = 'items', filters = {}, max_records = MAX_EXPORT_ROWS } = job;
  console.log(`[ExportWorker] Start exportId=${exportId} userId=${userId} table=${record_type} mode=${mode}`);

  const conn = await pool.getConnection();
  let filePath = null;

  try {
    // mark processing
    await conn.query('UPDATE exports SET status=? WHERE id=?', ['processing', exportId]);

    // ---- ACTIVITY LOG: started ----
    await updateActivityLog(exportId, userId, 'started', 'processing', exportName, null);

    // If job queued with filters, resolve them into export_items first
    if (mode === 'filters') {
      // Build WHERE & params using shared filter builders
      let whereObj;
      if (record_type === 'contacts') {
        whereObj = buildPeopleFilters(filters, true, userId); // returns { where, params }
      } else if (record_type === 'companies') {
        whereObj = buildCompanyFilters(filters, true, userId);
      } else {
        throw new Error(`Unsupported record_type: ${record_type}`);
      }

      // Cap the max_records to EXPORT_CHUNK_SIZE (or system limit)
      const limit = Math.min(Number(max_records) || MAX_EXPORT_ROWS, MAX_EXPORT_ROWS);

      // Select ids deterministically (ORDER BY id ASC)
      const fromClause = record_type === 'contacts'
        ? 'contacts c LEFT JOIN companies co ON c.company_id = co.id'
        : 'companies co';
      const idColumn = record_type === 'contacts' ? 'c.id' : 'co.id';
      const selectIdsSql = `SELECT ${idColumn} AS id FROM ${fromClause} ${whereObj.where} ORDER BY ${idColumn} ASC LIMIT ?`;

      const [idRows] = await conn.query(selectIdsSql, [...(whereObj.params || []), limit]);
      const ids = idRows.map(r => r.id);

      if (!ids.length) {
        // nothing matched — mark export completed with zero rows
        await conn.query('UPDATE exports SET status=?, processed_records=?, total_records=? WHERE id=?', ['completed', 0, 0, exportId]);
        await updateRedisProgress(userId, exportId, 0, 0);
        await updateActivityLog(exportId, userId, 'completed', 'completed', exportName, null, 0);
        console.log(`[ExportWorker] No records found for exportId=${exportId} (filters)`);
        return;
      }

      // Insert export_items in chunks, use INSERT IGNORE to avoid duplicates if present
      const chunks = chunkArray(ids, EXPORT_CHUNK_SIZE);
      for (const chunk of chunks) {
        const values = chunk.map(id => [exportId, id, record_type]);
        await conn.query('INSERT IGNORE INTO export_items (export_id, record_id, record_type) VALUES ?', [values]);
      }

      // Persist the actual total and reset redis progress
      await conn.query('UPDATE exports SET total_records=? WHERE id=?', [ids.length, exportId]);
      await updateRedisProgress(userId, exportId, 0, ids.length);

      // optional activity log about resolved ids
      await appendExportLog(exportId, 'resolved_filters', `Resolved ${ids.length} IDs from filters for user ${userId}`);
    }

    // -------- Now fetch export_items and stream CSV (works for both modes) --------
    const [rowsIds] = await conn.query('SELECT record_id FROM export_items WHERE export_id=? ORDER BY record_id ASC', [exportId]);
    const recordIds = rowsIds.map(r => r.record_id);
    if (!recordIds.length) throw new Error('No records to export');

    // Get all table columns except id, row_hash, created_at, updated_at
    const [columns] = await conn.query(`SHOW COLUMNS FROM \`${record_type}\``);
    const selectedCols = columns
      .map(c => c.Field)
      .filter(c => !['id', 'row_hash', 'createdAt', 'updatedAt'].includes(c));

    if (!selectedCols.length) {
      throw new Error('No selectable columns found for table: ' + record_type);
    }

    const columnSql = selectedCols.map(c => `\`${c}\``).join(',');

    // Determine file path (worker creates file)
    filePath = path.join(EXPORTS_ROOT, `user_${userId}`, `${exportName}.csv`);
    const writeStream = fs.createWriteStream(filePath);
    const csvStream = csv.format({ headers: selectedCols });
    csvStream.pipe(writeStream);

    const idChunks = chunkArray(recordIds, EXPORT_CHUNK_SIZE);
    let processed = 0;
    const total = recordIds.length;

    for (const chunk of idChunks) {
      const placeholders = chunk.map(() => '?').join(',');
      const sql = `SELECT ${columnSql} FROM \`${record_type}\` WHERE id IN (${placeholders})`;
      const [rows] = await conn.query(sql, chunk);

      for (const r of rows) {
        const outRow = {};
        for (const col of selectedCols) outRow[col] = r[col] != null ? r[col] : '';
        csvStream.write(outRow);
        processed++;
      }

      // Persist progress (DB + Redis) after each chunk
      await conn.query('UPDATE exports SET processed_records=? WHERE id=?', [processed, exportId]);
      await updateRedisProgress(userId, exportId, processed, total);
    }

    csvStream.end();
    await new Promise((resolve, reject) => writeStream.on('finish', resolve).on('error', reject));

    // Finalize export record
    await conn.query('UPDATE exports SET status=?, file_path=?, processed_records=? WHERE id=?', ['completed', filePath, processed, exportId]);

    // ---- ACTIVITY LOG: completed ----
    await updateActivityLog(exportId, userId, 'completed', 'completed', exportName, filePath, processed);
    await appendExportLog(exportId, 'completed', `Export completed with ${processed} records.`);

    console.log(`[ExportWorker] Completed exportId=${exportId} (${processed}/${total})`);
  } catch (err) {
    console.error('[ExportWorker] Failed export', exportId, err);
    try {
      await conn.query('UPDATE exports SET status=? WHERE id=?', ['failed', exportId]);
    } catch (e) {
      console.warn('[ExportWorker] Failed to mark export failed in DB', e);
    }

    // ---- ACTIVITY LOG: failed ----
    try {
      await updateActivityLog(exportId, userId, 'failed', 'failed', exportName, filePath, 0);
      await appendExportLog(exportId, 'failed', String(err.message || err));
    } catch (e) {
      console.warn('[ExportWorker] Failed to log failure', e);
    }

    if (filePath && fs.existsSync(filePath)) {
      try { fs.unlinkSync(filePath); } catch (e) { /* ignore */ }
    }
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
        // don't requeue by default (prevent infinite loop); change if you want requeue
        try { channel.nack(msg, false, false); } catch (e) { console.warn('nack failed', e); }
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


// // workers/exportWorker.js
// require('dotenv').config();
// const amqp = require('amqplib');
// const fs = require('fs');
// const path = require('path');
// const csv = require('fast-csv');
// const pool = require('../config/dbPool');
// const redisClient = require('../config/redis');

// // ---------------- CONFIG ---------------- //
// const EXPORT_QUEUE = 'csv_export_queue';
// const EXPORTS_ROOT = process.env.EXPORTS_ROOT || path.join(process.cwd(), 'exports');
// const EXPORT_CHUNK_SIZE = parseInt(process.env.EXPORT_CHUNK_SIZE || '1000', 10);

// if (!fs.existsSync(EXPORTS_ROOT)) fs.mkdirSync(EXPORTS_ROOT, { recursive: true });

// // ---------------- UTILITIES ---------------- //
// function chunkArray(arr, size) {
//   const chunks = [];
//   for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
//   return chunks;
// }

// function makeExportPath(userId, exportId, tableName, exportName) {
//   const userDir = path.join(EXPORTS_ROOT, `user_${userId}`);
//   if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });
//   const safeName = (exportName || tableName).replace(/[^a-zA-Z0-9-_\. ]/g, '_').slice(0, 200);
//   return path.join(userDir, `${exportId}_${tableName}_${safeName}_${Date.now()}.csv`);
// }

// async function getTableColumns(tableName, excludedCols = ['row_hash','password_hash','internal_notes','created_at','updated_at']) {
//   const [columns] = await pool.query(`SHOW COLUMNS FROM \`${tableName}\``);
//   return columns.map(c => c.Field).filter(c => !excludedCols.includes(c));
// }

// async function updateRedisProgress(userId, exportId, processed, total) {
//   const key = `export_progress:${userId}:${exportId}`;
//   const percent = total > 0 ? Math.round((processed / total) * 100) : 0;
//   await redisClient.hset(key, 'processed', processed, 'total', total, 'progress', percent);
//   await redisClient.expire(key, 86400);
// }

// async function appendExportLog(exportId, eventType, message) {
//   try {
//     await pool.query('INSERT INTO export_logs (export_id, event_type, message) VALUES (?, ?, ?)', [exportId, eventType, message]);
//   } catch (err) {
//     console.warn('[ExportWorker] Failed to insert export_log', err);
//   }
// }

// async function processExportJob(job) {
//   const { exportId, userId, record_type, exportName } = job;
//   console.log(`[ExportWorker] Start exportId=${exportId} userId=${userId} table=${record_type}`);

//   const conn = await pool.getConnection();
//   let filePath = null;

//   try {
//     await conn.query('UPDATE exports SET status=? WHERE id=?', ['processing', exportId]);

//     // Fetch IDs to export
//     const [rowsIds] = await conn.query('SELECT record_id FROM export_items WHERE export_id=?', [exportId]);
//     const recordIds = rowsIds.map(r => r.record_id);
//     if (!recordIds.length) throw new Error('No records to export');

//     // Get all table columns except id, row_hash, created_at, updated_at
//     const [columns] = await conn.query(`SHOW COLUMNS FROM \`${record_type}\``);
//     const selectedCols = columns
//       .map(c => c.Field)
//       .filter(c => !['id', 'row_hash', 'createdAt', 'updatedAt'].includes(c));

//     const columnSql = selectedCols.map(c => `\`${c}\``).join(',');

//     // Use exact user-given exportName for the file
//     filePath = path.join(EXPORTS_ROOT, `user_${userId}`, `${exportName}.csv`);
//     const writeStream = fs.createWriteStream(filePath);
//     const csvStream = csv.format({ headers: selectedCols });
//     csvStream.pipe(writeStream);

//     const idChunks = chunkArray(recordIds, EXPORT_CHUNK_SIZE);
//     let processed = 0;
//     const total = recordIds.length;

//     for (const chunk of idChunks) {
//       const placeholders = chunk.map(() => '?').join(',');
//       const sql = `SELECT ${columnSql} FROM \`${record_type}\` WHERE id IN (${placeholders})`;
//       const [rows] = await conn.query(sql, chunk);

//       for (const r of rows) {
//         const outRow = {};
//         for (const col of selectedCols) outRow[col] = r[col] != null ? r[col] : '';
//         csvStream.write(outRow);
//         processed++;
//       }

//       await conn.query('UPDATE exports SET processed_records=? WHERE id=?', [processed, exportId]);
//       await updateRedisProgress(userId, exportId, processed, total);
//     }

//     csvStream.end();
//     await new Promise((resolve, reject) => writeStream.on('finish', resolve).on('error', reject));

//     await conn.query('UPDATE exports SET status=?, file_path=?, processed_records=? WHERE id=?', ['completed', filePath, processed, exportId]);

//     console.log(`[ExportWorker] Completed exportId=${exportId}`);
//   } catch (err) {
//     console.error('[ExportWorker] Failed export', exportId, err);
//     await conn.query('UPDATE exports SET status=? WHERE id=?', ['failed', exportId]);
//     if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
//   } finally {
//     conn.release();
//   }
// }


// // ---------------- RABBITMQ WORKER ---------------- //
// async function startWorker() {
//   try {
//     const conn = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');
//     const channel = await conn.createChannel();
//     await channel.assertQueue(EXPORT_QUEUE, { durable: true });
//     channel.prefetch(1);

//     console.log(`🚀 Export worker listening on queue: ${EXPORT_QUEUE}`);

//     channel.consume(EXPORT_QUEUE, async msg => {
//       if (!msg) return;
//       try {
//         const job = JSON.parse(msg.content.toString());
//         await processExportJob(job);
//         channel.ack(msg);
//       } catch (err) {
//         console.error('[ExportWorker] Error processing job', err);
//         channel.nack(msg, false, false);
//       }
//     }, { noAck: false });

//     // Graceful shutdown
//     process.once('SIGINT', async () => { await channel.close(); await conn.close(); process.exit(0); });
//     process.once('SIGTERM', async () => { await channel.close(); await conn.close(); process.exit(0); });
//   } catch (err) {
//     console.error('[ExportWorker] Fatal error:', err);
//     process.exit(1);
//   }
// }

// startWorker();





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
