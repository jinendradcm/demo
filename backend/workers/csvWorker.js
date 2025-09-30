const amqp = require("amqplib");
const pool = require("../config/dbPool");
const { bulkIndexContacts, bulkIndexCompanies } = require("../services/esSync");
const redisClient = require("../config/redis");
const pLimit = require("p-limit");

const CONCURRENCY_LIMIT = 5;
const limit = pLimit(CONCURRENCY_LIMIT);
const CHUNK_SIZE = 5000;

async function processBatch(tableName, batch, bulkIndexFn, userId) {
  if (!batch.length) return 0;

  const cols = Object.keys(batch[0]);
  const placeholders = "(" + cols.map(() => "?").join(",") + ")";
  const values = batch.flatMap(obj => Object.values(obj));

  const [result] = await pool.query(
    `INSERT IGNORE INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
    values
  );

  const insertedCount = result.affectedRows;

  if (insertedCount > 0) {
    const [insertedRows] = await pool.query(
      `SELECT * FROM ${tableName} ORDER BY id DESC LIMIT ?`,
      [insertedCount]
    );

    const tasks = [];
    for (let i = 0; i < insertedRows.length; i += CHUNK_SIZE) {
      const chunk = insertedRows.slice(i, i + CHUNK_SIZE);
      tasks.push(limit(() => bulkIndexFn(chunk)));
    }
    await Promise.all(tasks);

    // Update Redis
    if (userId) await redisClient.incrby(`upload_progress:${userId}:${tableName}`, insertedCount);
  }

  return insertedCount;
}

// Consume queue
async function startWorker() {
  const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
  const channel = await conn.createChannel();
  await channel.assertQueue("csv_upload_queue", { durable: true });
  channel.prefetch(1);

  console.log("📥 CSV Worker waiting for messages...");

  channel.consume("csv_upload_queue", async msg => {
    if (msg !== null) {
      const { tableName, batch, userId } = JSON.parse(msg.content.toString());
      try {
        if (tableName === "contacts") {
          await processBatch("contacts", batch, bulkIndexContacts, userId);
        } else if (tableName === "companies") {
          await processBatch("companies", batch, bulkIndexCompanies, userId);
        }
        channel.ack(msg);
      } catch (err) {
        console.error("Worker batch error:", err);
        channel.nack(msg, false, true); // retry
      }
    }
  });
}

startWorker().catch(console.error);
