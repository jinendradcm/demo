// // controllers/exportController.js
// require("dotenv").config();
// const amqp = require("amqplib");
// const fs = require("fs");
// const path = require("path");
// const pool = require("../config/dbPool");
// const redisClient = require("../config/redis");

// const EXPORTS_ROOT = path.join(__dirname, "..", "exports");
// const EXPORT_QUEUE = "csv_export_queue";

// // ensure folder exists
// if (!fs.existsSync(EXPORTS_ROOT)) fs.mkdirSync(EXPORTS_ROOT, { recursive: true });

// let amqpChannel;

// /**
//  * Get or create shared RabbitMQ channel
//  */
// async function getChannel() {
//   if (amqpChannel) return amqpChannel;
//   const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
//   amqpChannel = await conn.createChannel();
//   await amqpChannel.assertQueue(EXPORT_QUEUE, { durable: true });
//   return amqpChannel;
// }

// /**
//  * Create a new export job
//  */
// exports.createExport = async (req, res) => {
//   const userId = req.user?.id || 1;
//   const { tableName, selectedIds = [], exportName } = req.body;

//   if (!["contacts", "companies"].includes(tableName)) {
//     return res.status(400).json({ success: false, message: "Invalid table name" });
//   }

//   const exportTitle = exportName?.trim() || `${tableName}_export_${Date.now()}`;
//   const exportDir = path.join(EXPORTS_ROOT, `user_${userId}`);
//   if (!fs.existsSync(exportDir)) fs.mkdirSync(exportDir, { recursive: true });

//   const filePath = path.join(exportDir, `${exportTitle}.csv`);

//   try {
//     // create DB record
//     const [result] = await pool.query(
//       `INSERT INTO exports (user_id, export_name, table_name, file_path, status)
//        VALUES (?, ?, ?, ?, 'pending')`,
//       [userId, exportTitle, tableName, filePath]
//     );
//     const exportId = result.insertId;

//     // get total count (for progress)
//     let totalCount = 0;
//     if (selectedIds.length > 0) {
//       totalCount = selectedIds.length;
//     } else {
//       const [rows] = await pool.query(`SELECT COUNT(*) as cnt FROM ${tableName}`);
//       totalCount = rows[0].cnt;
//     }

//     // store total in Redis for tracking
//     const redisKey = `export_progress:${userId}:${exportId}`;
//     await redisClient.hset(redisKey, { processed: 0, total: totalCount, progress: 0 });
//     await redisClient.expire(redisKey, 86400); // 1 day TTL

//     // publish to RabbitMQ
//     const channel = await getChannel();
//     await channel.sendToQueue(
//       EXPORT_QUEUE,
//       Buffer.from(
//         JSON.stringify({
//           exportId,
//           userId,
//           tableName,
//           filePath,
//           selectedIds,
//         })
//       ),
//       { persistent: true }
//     );

//     res.json({
//       success: true,
//       message: "Export job queued successfully",
//       exportId,
//       exportName: exportTitle,
//     });
//   } catch (err) {
//     console.error("❌ Error creating export:", err);
//     res.status(500).json({ success: false, message: "Server error creating export job" });
//   }
// };

// /**
//  * List all user exports
//  */
// exports.listExports = async (req, res) => {
//   const userId = req.user?.id || 1;
//   try {
//     const [rows] = await pool.query(
//       "SELECT id, export_name, table_name, status, created_at FROM exports WHERE user_id = ? ORDER BY created_at DESC",
//       [userId]
//     );
//     res.json({ success: true, data: rows });
//   } catch (err) {
//     console.error("❌ Error listing exports:", err);
//     res.status(500).json({ success: false, message: "Failed to list exports" });
//   }
// };

// /**
//  * Get export progress (from Redis)
//  */
// exports.getExportProgress = async (req, res) => {
//   const userId = req.user?.id || 1;
//   const exportId = req.params.id;

//   try {
//     const redisKey = `export_progress:${userId}:${exportId}`;
//     const data = await redisClient.hgetall(redisKey);
//     if (!data || !data.total) {
//       return res.status(404).json({ success: false, message: "Progress not found" });
//     }
//     data.progress = ((data.processed / data.total) * 100).toFixed(2);
//     res.json({ success: true, data });
//   } catch (err) {
//     console.error("❌ Error getting export progress:", err);
//     res.status(500).json({ success: false, message: "Failed to get progress" });
//   }
// };

// /**
//  * Download completed export file
//  */
// exports.downloadExport = async (req, res) => {
//   const userId = req.user?.id || 1;
//   const exportId = req.params.id;

//   try {
//     const [rows] = await pool.query(
//       "SELECT file_path, status FROM exports WHERE id = ? AND user_id = ?",
//       [exportId, userId]
//     );

//     if (!rows.length) {
//       return res.status(404).json({ success: false, message: "Export not found" });
//     }

//     const { file_path, status } = rows[0];
//     if (status !== "completed" || !fs.existsSync(file_path)) {
//       return res.status(400).json({ success: false, message: "Export not ready for download" });
//     }

//     res.download(file_path, path.basename(file_path));
//   } catch (err) {
//     console.error("❌ Error downloading export:", err);
//     res.status(500).json({ success: false, message: "Failed to download export" });
//   }
// };



// controllers/exportController.js
require("dotenv").config();
const amqp = require("amqplib");
const fs = require("fs");
const path = require("path");
const csv = require("fast-csv");
const pool = require("../config/dbPool");
const redisClient = require("../config/redis");

const EXPORTS_ROOT = path.join(__dirname, "..", "exports");
const EXPORT_QUEUE = "csv_export_queue";
const EXPORT_ROW_LIMIT = 25000; // max rows per export
const EXPORT_CHUNK_SIZE = 1000; // fetch chunk size

// Ensure exports root exists
if (!fs.existsSync(EXPORTS_ROOT)) fs.mkdirSync(EXPORTS_ROOT, { recursive: true });

let amqpChannel;

// ---------- RabbitMQ Channel ----------
async function getChannel() {
  if (amqpChannel) return amqpChannel;
  const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
  amqpChannel = await conn.createChannel();
  await amqpChannel.assertQueue(EXPORT_QUEUE, { durable: true });
  return amqpChannel;
}

// ---------- Utilities ----------
function makeExportPath(userId, exportId, recordType, exportName) {
  const userDir = path.join(EXPORTS_ROOT, `user_${userId}`);
  if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });
  const safeName = (exportName || recordType).replace(/[^a-zA-Z0-9-_\. ]/g, "_").slice(0, 200);
  return path.join(userDir, `${exportId}_${recordType}_${safeName}_${Date.now()}.csv`);
}

function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
}

async function getExportColumns(recordType, excludedCols = ['row_hash', 'password_hash', 'internal_notes', 'created_at', 'updated_at']) {
  const [columns] = await pool.query(`SHOW COLUMNS FROM \`${recordType}\``);
  return columns.map(c => c.Field).filter(c => !excludedCols.includes(c));
}

async function updateRedisProgress(userId, exportId, processed, total) {
  const key = `export_progress:${userId}:${exportId}`;
  const percent = total > 0 ? Math.round((processed / total) * 100) : 0;
  await redisClient.hset(key, 'processed', processed, 'total', total, 'progress', percent);
  await redisClient.expire(key, 86400);
}
// ---------- CREATE EXPORT ----------
exports.createExport = async (req, res) => {
  const userId = req.user?.id || 1;
  const { record_type, selectedIds = [], exportName } = req.body;

  if (!["contacts", "companies"].includes(record_type)) {
    return res.status(400).json({ success: false, message: "Invalid record type" });
  }

  try {
    // Use exactly the user-provided exportName for the file
    const exportTitle = exportName?.trim() || `${record_type}_export_${Date.now()}`;
    const userDir = path.join(EXPORTS_ROOT, `user_${userId}`);
    if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });
    const filePath = path.join(userDir, `${exportTitle}.csv`);

    // Create export record in DB
    const [result] = await pool.query(
      `INSERT INTO exports (user_id, export_name, record_type, file_path, status, total_records, processed_records)
       VALUES (?, ?, ?, ?,?,?,?)`,
      [userId, exportTitle, record_type, filePath, 'pending', 0, 0]
    );
    const exportId = result.insertId;

    // Determine which IDs to export (limit 25k)
    let idsToExport = [];
    if (selectedIds.length > 0) {
      idsToExport = selectedIds.slice(0, EXPORT_ROW_LIMIT);
    } else {
      const [rows] = await pool.query(
        `SELECT id FROM \`${record_type}\` ORDER BY id ASC LIMIT ?`,
        [EXPORT_ROW_LIMIT]
      );
      idsToExport = rows.map(r => r.id);
    }

    // Store export items
    if (idsToExport.length > 0) {
      const values = idsToExport.map(id => [exportId, id]);
      await pool.query(`INSERT INTO export_items (export_id, record_id) VALUES ?`, [values]);
    }

    // Update total_records in DB
    const totalToStore = idsToExport.length;
    await pool.query('UPDATE exports SET total_records=? WHERE id=?', [totalToStore, exportId]);

    // Save initial progress in Redis
    await redisClient.hset(`export_progress:${userId}:${exportId}`, {
      processed: 0,
      total: totalToStore,
      progress: 0
    });
    await redisClient.expire(`export_progress:${userId}:${exportId}`, 86400);

    // Publish export job to RabbitMQ
    const channel = await getChannel();
    await channel.sendToQueue(
      EXPORT_QUEUE,
      Buffer.from(JSON.stringify({ exportId, userId, record_type, filePath, exportName: exportTitle })),
      { persistent: true }
    );

    res.json({
      success: true,
      exportId,
      exportName: exportTitle,
      message: "Export queued successfully"
    });
  } catch (err) {
    console.error("❌ Error creating export:", err);
    res.status(500).json({ success: false, message: "Server error creating export" });
  }
};

// ---------- LIST EXPORTS ----------
exports.listExports = async (req, res) => {
  const userId = req.user?.id || 1;
  try {
    const [rows] = await pool.query(
      "SELECT id, export_name, record_type,processed_records, created_at FROM exports WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("❌ Error listing exports:", err);
    res.status(500).json({ success: false, message: "Failed to list exports" });
  }
};

// ---------- GET EXPORT PROGRESS ----------
exports.getExportProgress = async (req, res) => {
  const userId = req.user?.id ;
  const exportId = req.params.id;
  try {
    const key = `export_progress:${userId}:${exportId}`;
    const data = await redisClient.hgetall(key);
    if (!data || !data.total)
      return res.status(404).json({ success: false, message: "Progress not found" });
    data.progress = ((data.processed / data.total) * 100).toFixed(2);
    res.json({ success: true, data });
  } catch (err) {
    console.error("❌ Error getting progress:", err);
    res.status(500).json({ success: false, message: "Failed to get progress" });
  }
};

// ---------- DOWNLOAD EXPORT ----------
exports.downloadExport = async (req, res) => {
  const userId = req.user?.id || 1;
  const exportId = req.params.id;
  try {
    const [rows] = await pool.query(
      "SELECT file_path, status FROM exports WHERE id=? AND user_id=?",
      [exportId, userId]
    );
    if (!rows.length)
      return res.status(404).json({ success: false, message: "Export not found" });

    const { file_path, status } = rows[0];
    if (status !== "completed" || !fs.existsSync(file_path))
      return res.status(400).json({ success: false, message: "Export not ready" });

    res.download(file_path, path.basename(file_path));
  } catch (err) {
    console.error("❌ Error downloading export:", err);
    res.status(500).json({ success: false, message: "Failed to download export" });
  }
};
