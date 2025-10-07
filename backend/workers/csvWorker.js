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



// workers/csvUploadWorker.js
require("dotenv").config();
const amqp = require("amqplib");
const pool = require("../config/dbPool");
const redisClient = require("../config/redis");
const {
  bulkIndexContacts,
  bulkIndexCompanies
} = require("../services/esSync");

const QUEUE_NAME = "csv_upload_queue";
const BATCH_SIZE = 5000;

async function processBatch(tableName, batch, userId) {
  if (!batch.length) return 0;

  const cols = Object.keys(batch[0]);
  const placeholders = "(" + cols.map(() => "?").join(",") + ")";
  const values = batch.flatMap(obj => Object.values(obj));

  try {
    const [result] = await pool.query(
      `INSERT IGNORE INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
      values
    );
    const insertedCount = result.affectedRows;

    // Update Redis progress
    const redisKey = `upload_progress:${userId}:${tableName}`;
    await redisClient.incrby(redisKey, insertedCount);

    // Fetch inserted rows for ES indexing
    if (insertedCount > 0) {
      const [insertedRows] = await pool.query(
        `SELECT * FROM ${tableName} ORDER BY id DESC LIMIT ?`,
        [insertedCount]
      );

      if (tableName === "contacts") {
        await bulkIndexContacts(insertedRows);
      } else if (tableName === "companies") {
        await bulkIndexCompanies(insertedRows);
      }
    }

    return insertedCount;
  } catch (err) {
    console.error(`[Worker] Failed batch insert for ${tableName}`, err);
    return 0;
  }
}

async function startWorker() {
  try {
    const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
    const channel = await conn.createChannel();
    await channel.assertQueue(QUEUE_NAME, { durable: true });
    channel.prefetch(1);

    console.log(`🚀 Worker listening on queue: ${QUEUE_NAME}`);

    channel.consume(
      QUEUE_NAME,
      async msg => {
        if (!msg) return;

        try {
          const { tableName, batch, userId } = JSON.parse(msg.content.toString());
          console.log(`[Worker] Processing batch (${batch.length}) for ${tableName}`);
          await processBatch(tableName, batch, userId);
          channel.ack(msg);
        } catch (err) {
          console.error("[Worker] Error processing message", err);
          channel.nack(msg, false, true); // requeue
        }
      },
      { noAck: false }
    );
  } catch (err) {
    console.error("[Worker] Failed to start", err);
    process.exit(1);
  }
}

startWorker();
