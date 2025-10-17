// // controllers/exportController.js
// require("dotenv").config();
// const amqp = require("amqplib");
// const fs = require("fs");
// const path = require("path");
// const csv = require("fast-csv");
// const pool = require("../config/dbPool");
// const redisClient = require("../config/redis");
// const { logSearchAction } = require("../utils/logHelper"); // <-- logging util

// const EXPORTS_ROOT = path.join(__dirname, "..", "exports");
// const EXPORT_QUEUE = "csv_export_queue";
// const EXPORT_ROW_LIMIT = 25000; // max rows per export
// const EXPORT_CHUNK_SIZE = 1000; // fetch chunk size

// if (!fs.existsSync(EXPORTS_ROOT)) fs.mkdirSync(EXPORTS_ROOT, { recursive: true });

// let amqpChannel;

// async function getChannel() {
//   if (amqpChannel) return amqpChannel;
//   const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
//   amqpChannel = await conn.createChannel();
//   await amqpChannel.assertQueue(EXPORT_QUEUE, { durable: true });
//   return amqpChannel;
// }

// function makeExportPath(userId, exportId, recordType, exportName) {
//   const userDir = path.join(EXPORTS_ROOT, `user_${userId}`);
//   if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });
//   const safeName = (exportName || recordType).replace(/[^a-zA-Z0-9-_\. ]/g, "_").slice(0, 200);
//   return path.join(userDir, `${exportId}_${recordType}_${safeName}_${Date.now()}.csv`);
// }

// function chunkArray(arr, size) {
//   const chunks = [];
//   for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
//   return chunks;
// }

// async function getExportColumns(recordType, excludedCols = ['row_hash', 'password_hash', 'internal_notes', 'created_at', 'updated_at']) {
//   const [columns] = await pool.query(`SHOW COLUMNS FROM \`${recordType}\``);
//   return columns.map(c => c.Field).filter(c => !excludedCols.includes(c));
// }

// async function updateRedisProgress(userId, exportId, processed, total) {
//   const key = `export_progress:${userId}:${exportId}`;
//   const percent = total > 0 ? Math.round((processed / total) * 100) : 0;
//   await redisClient.hset(key, 'processed', processed, 'total', total, 'progress', percent);
//   await redisClient.expire(key, 86400);
// }

// // ---------- CREATE EXPORT ----------
// exports.createExport = async (req, res) => {
//   const userId = req.user?.id || 1;
//   const { record_type, selectedIds = [], exportName } = req.body;

//   if (!["contacts", "companies"].includes(record_type)) {
//     return res.status(400).json({ success: false, message: "Invalid record type" });
//   }

//   try {
//     const exportTitle = exportName?.trim() || `${record_type}_export_${Date.now()}`;
//     const userDir = path.join(EXPORTS_ROOT, `user_${userId}`);
//     if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });
//     const filePath = path.join(userDir, `${exportTitle}.csv`);

//     const [result] = await pool.query(
//       `INSERT INTO exports (user_id, export_name, record_type, file_path, status, total_records, processed_records)
//        VALUES (?, ?, ?, ?,?,?,?)`,
//       [userId, exportTitle, record_type, filePath, 'pending', 0, 0]
//     );
//     const exportId = result.insertId;

//     let idsToExport = [];
//     if (selectedIds.length > 0) {
//       idsToExport = selectedIds.slice(0, EXPORT_ROW_LIMIT);
//     } else {
//       const [rows] = await pool.query(
//         `SELECT id FROM \`${record_type}\` ORDER BY id ASC LIMIT ?`,
//         [EXPORT_ROW_LIMIT]
//       );
//       idsToExport = rows.map(r => r.id);
//     }

//     if (idsToExport.length > 0) {
//       const values = idsToExport.map(id => [exportId, id]);
//       await pool.query(`INSERT INTO export_items (export_id, record_id) VALUES ?`, [values]);
//     }

//     const totalToStore = idsToExport.length;
//     await pool.query('UPDATE exports SET total_records=? WHERE id=?', [totalToStore, exportId]);

//     await redisClient.hset(`export_progress:${userId}:${exportId}`, {
//       processed: 0,
//       total: totalToStore,
//       progress: 0
//     });
//     await redisClient.expire(`export_progress:${userId}:${exportId}`, 86400);

//     const channel = await getChannel();
//     await channel.sendToQueue(
//       EXPORT_QUEUE,
//       Buffer.from(JSON.stringify({ exportId, userId, record_type, filePath, exportName: exportTitle })),
//       { persistent: true }
//     );

//     // ---- LOG EXPORT CREATION ----
//     if (req.user) {
//       await logSearchAction({
//         user_id: req.user.id,
//         name: req.user.name,
//         user_type: req.user.role,
//         action: "CreateExport",
//         description: `Queued export: ${exportTitle} (${record_type}) with ${totalToStore} records`
//       });
//     }

//     res.json({
//       success: true,
//       exportId,
//       exportName: exportTitle,
//       message: "Export queued successfully"
//     });
//   } catch (err) {
//     console.error("❌ Error creating export:", err);
//     res.status(500).json({ success: false, message: "Server error creating export" });
//   }
// };

// // ---------- LIST EXPORTS ----------
// exports.listExports = async (req, res) => {
//   const userId = req.user?.id || 1;
//   try {
//     const [rows] = await pool.query(
//       "SELECT id, export_name, record_type,processed_records, created_at FROM exports WHERE user_id = ? ORDER BY created_at DESC",
//       [userId]
//     );
//     res.json({ success: true, data: rows });
//   } catch (err) {
//     console.error("❌ Error listing exports:", err);
//     res.status(500).json({ success: false, message: "Failed to list exports" });
//   }
// };

// // ---------- GET EXPORT PROGRESS ----------
// exports.getExportProgress = async (req, res) => {
//   const userId = req.user?.id;
//   const exportId = req.params.id;
//   try {
//     const key = `export_progress:${userId}:${exportId}`;
//     const data = await redisClient.hgetall(key);
//     if (!data || !data.total)
//       return res.status(404).json({ success: false, message: "Progress not found" });

//     data.progress = ((data.processed / data.total) * 100).toFixed(2);

//     // ---- LOG PROGRESS CHECK ----
//     if (req.user) {
//       await logSearchAction({
//         user_id: req.user.id,
//         name: req.user.name,
//         user_type: req.user.role,
//         action: "CheckExportProgress",
//         description: `Checked progress for export ID: ${exportId}, progress: ${data.progress}%`
//       });
//     }

//     res.json({ success: true, data });
//   } catch (err) {
//     console.error("❌ Error getting progress:", err);
//     res.status(500).json({ success: false, message: "Failed to get progress" });
//   }
// };

// // ---------- DOWNLOAD EXPORT ----------
// exports.downloadExport = async (req, res) => {
//   const userId = req.user?.id || 1;
//   const exportId = req.params.id;
//   try {
//     const [rows] = await pool.query(
//       "SELECT file_path, status, export_name FROM exports WHERE id=? AND user_id=?",
//       [exportId, userId]
//     );
//     if (!rows.length)
//       return res.status(404).json({ success: false, message: "Export not found" });

//     const { file_path, status, export_name } = rows[0];
//     if (status !== "completed" || !fs.existsSync(file_path))
//       return res.status(400).json({ success: false, message: "Export not ready" });

// const fileName = path.basename(file_path);
// const logMessage = `User ${req.user.name} (${req.user.role}) downloaded export file: ${fileName}`;

// const relativeFilePath = path.relative(EXPORTS_ROOT, file_path);
// await pool.query(
//   'INSERT INTO export_logs (export_id, event_type, message, file_path) VALUES (?, ?, ?, ?)',
//   [exportId, 'downloaded', logMessage, relativeFilePath]
// );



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
const { logSearchAction } = require("../utils/logHelper"); // <-- logging util

const EXPORTS_ROOT = path.join(__dirname, "..", "exports");
const EXPORT_QUEUE = "csv_export_queue";
const EXPORT_ROW_LIMIT = 25000; // max rows per export
const EXPORT_CHUNK_SIZE = 1000; // fetch chunk size


if (!fs.existsSync(EXPORTS_ROOT)) fs.mkdirSync(EXPORTS_ROOT, { recursive: true });

let amqpChannel;

async function getChannel() {
  if (amqpChannel) return amqpChannel;
  const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
  amqpChannel = await conn.createChannel();
  await amqpChannel.assertQueue(EXPORT_QUEUE, { durable: true });
  return amqpChannel;
}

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
    // Ensure export title does not end with .csv
    let exportTitle = exportName?.trim() || `${record_type}_export_${Date.now()}`;
    if (exportTitle.toLowerCase().endsWith('.csv')) {
      exportTitle = exportTitle.slice(0, -4);
    }

    const userDir = path.join(EXPORTS_ROOT, `user_${userId}`);
    if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });

    // Append .csv only once
    const filePath = path.join(userDir, `${exportTitle}.csv`);

    const [result] = await pool.query(
      `INSERT INTO exports (user_id, export_name, record_type, file_path, status, total_records, processed_records)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, exportTitle, record_type, filePath, 'pending', 0, 0]
    );
    const exportId = result.insertId;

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

    if (idsToExport.length > 0) {
      const values = idsToExport.map(id => [exportId, id]);
      await pool.query(`INSERT INTO export_items (export_id, record_id) VALUES ?`, [values]);
    }

    const totalToStore = idsToExport.length;
    await pool.query('UPDATE exports SET total_records=? WHERE id=?', [totalToStore, exportId]);

    await redisClient.hset(`export_progress:${userId}:${exportId}`, {
      processed: 0,
      total: totalToStore,
      progress: 0
    });
    await redisClient.expire(`export_progress:${userId}:${exportId}`, 86400);

    // ---- LOG EXPORT CREATION TO ACTIVITY_LOGS ----
    await pool.query(
      `INSERT INTO activity_logs 
        (user_id, related_id, related_type, event_type, file_name, status, started_at)
       VALUES (?, ?, 'export', 'created', ?, 'processing', NOW())`,
      [userId, exportId, exportTitle]
    );

    const channel = await getChannel();
    await channel.sendToQueue(
      EXPORT_QUEUE,
      Buffer.from(JSON.stringify({ exportId, userId, record_type, filePath, exportName: exportTitle })),
      { persistent: true }
    );

    if (req.user) {
      await logSearchAction({
        user_id: req.user.id,
        name: req.user.name,
        user_type: req.user.role,
        action: "CreateExport",
        description: `Queued export: ${exportTitle} (${record_type}) with ${totalToStore} records`
      });
    }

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
  const userId = req.user?.id;
  const exportId = req.params.id;
  try {
    const key = `export_progress:${userId}:${exportId}`;
    const data = await redisClient.hgetall(key);
    if (!data || !data.total)
      return res.status(404).json({ success: false, message: "Progress not found" });

    data.progress = ((data.processed / data.total) * 100).toFixed(2);

    // ---- LOG PROGRESS CHECK ----
    if (req.user) {
      await logSearchAction({
        user_id: req.user.id,
        name: req.user.name,
        user_type: req.user.role,
        action: "CheckExportProgress",
        description: `Checked progress for export ID: ${exportId}, progress: ${data.progress}%`
      });
    }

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
      "SELECT file_path, status, export_name FROM exports WHERE id=? AND user_id=?",
      [exportId, userId]
    );
    if (!rows.length)
      return res.status(404).json({ success: false, message: "Export not found" });

    const { file_path, status, export_name } = rows[0];
    if (status !== "completed" || !fs.existsSync(file_path))
      return res.status(400).json({ success: false, message: "Export not ready" });

    const fileName = path.basename(file_path);
    const logMessage = `User ${req.user.name} (${req.user.role}) downloaded export file: ${fileName}`;
    const relativeFilePath = path.relative(EXPORTS_ROOT, file_path);

    // ---- LOG TO EXPORT_LOGS ----
    await pool.query(
      'INSERT INTO export_logs (export_id, event_type, message, file_path) VALUES (?, ?, ?, ?)',
      [exportId, 'downloaded', logMessage, relativeFilePath]
    );

    // ---- LOG TO ACTIVITY_LOGS ----
    await pool.query(
      `INSERT INTO activity_logs 
        (user_id, related_id, related_type, event_type, file_name, file_path, status, started_at, completed_at)
       VALUES (?, ?, 'export', 'downloaded', ?, ?, 'completed', NOW(), NOW())`,
      [userId, exportId, export_name, file_path]
    );

    // ---- SEND EMAIL TO USER ----
    const [userRows] = await pool.query("SELECT email, name FROM users WHERE id = ?", [userId]);
    if (userRows.length > 0) {
      const userEmail = userRows[0].email;
      const userName = userRows[0].name;

      // setup transporter
      const nodemailer = require("nodemailer");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: `"${process.env.APP_NAME || 'Data Export System'}" <${process.env.SMTP_USER}>`,
        to: userEmail,
        subject: `Your export "${export_name}" was downloaded`,
        html: `
          <p>Hi ${userName || 'User'},</p>
          <p>This is to confirm that your export <b>${export_name}</b> was successfully downloaded on <b>${new Date().toLocaleString()}</b>.</p>
          <p>If you did not perform this action, please contact support immediately.</p>
          <br/>
          
          <p>— ${process.env.APP_NAME || 'Your App Team'}</p>
        `,
      };

      try {
        await transporter.sendMail(mailOptions);
        console.log(`📧 Email sent to ${userEmail} confirming export download.`);
      } catch (mailErr) {
        console.error("⚠️ Failed to send download email:", mailErr);
      }
    }

    // ---- RETURN FILE FOR DOWNLOAD ----
    res.download(file_path, path.basename(file_path));

  } catch (err) {
    console.error("❌ Error downloading export:", err);
    res.status(500).json({ success: false, message: "Failed to download export" });
  }
};