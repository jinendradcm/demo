const pool = require('../config/dbPool');
const { formatResponse } = require('../utils/responseFormatter');
const { hashPassword, comparePassword } = require('../utils/crypto');
const path = require('path');
const fs = require('fs');
const { PassThrough } = require("stream");
const csv = require("fast-csv");


async function createUser(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json(formatResponse(false, 'All fields are required'));
    }

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json(formatResponse(false, 'Invalid role'));
    }

    // Hash password before inserting
    const hashedPassword = await hashPassword(password);

    const [result] = await pool.query(
      `INSERT INTO users 
        (name, email, password_hash, role, is_active, created_at, updated_at) 
       VALUES (?, ?, ?, ?, 1, NOW(), NOW())`,
      [name, email, hashedPassword, role]
    );

    const userId = result.insertId;

    // Log activity
    await pool.query(
      'INSERT INTO user_logs (user_id, action, metadata, created_at) VALUES (?, ?, ?, NOW())',
      [req.user.id, 'create_user', JSON.stringify({ created_user_id: userId, email })]
    );

    res.json(formatResponse(true, 'User created successfully', { id: userId, name, email, role }));
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const { userId, name, role } = req.body;
    if (!userId) return res.status(400).json(formatResponse(false, 'userId is required'));

    await pool.query(
      'UPDATE users SET name = ?, role = ?, updated_at = NOW() WHERE id = ?',
      [name, role, userId]
    );

    // Log activity
    await pool.query(
      'INSERT INTO user_logs (user_id, action, metadata, created_at) VALUES (?, ?, ?, NOW())',
      [req.user.id, 'update_user', JSON.stringify({ updated_user_id: userId })]
    );

    res.json(formatResponse(true, 'User updated successfully'));
  } catch (err) {
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json(formatResponse(false, 'userId is required'));

    await pool.query('DELETE FROM users WHERE id = ?', [userId]);

    // Log activity
    await pool.query(
      'INSERT INTO user_logs (user_id, action, metadata, created_at) VALUES (?, ?, ?, NOW())',
      [req.user.id, 'delete_user', JSON.stringify({ deleted_user_id: userId })]
    );

    res.json(formatResponse(true, `User ID ${userId} deleted successfully`));
  } catch (err) {
    next(err);
  }
}

async function resetPassword(req, res, next) {
  try {
    const { userId, oldPassword, newPassword } = req.body;
    if (!userId || !oldPassword || !newPassword) {
      return res.status(400).json(formatResponse(false, 'userId, oldPassword and newPassword are required'));
    }

    // Fetch user
    const [rows] = await pool.query('SELECT password_hash FROM users WHERE id = ?', [userId]);
    const user = rows[0];
    if (!user) return res.status(400).json(formatResponse(false, 'User not found'));

    // Verify old password
    const isValid = await comparePassword(oldPassword, user.password_hash);
    if (!isValid) return res.status(400).json(formatResponse(false, 'Old password is incorrect'));

    // Hash new password
    const hashedPassword = await hashPassword(newPassword);

    // Update password and updated_at
    await pool.query('UPDATE users SET password_hash = ?, updated_at = NOW() WHERE id = ?', [hashedPassword, userId]);

    // Log activity
    await pool.query(
      'INSERT INTO user_logs (user_id, action, metadata, created_at) VALUES (?, ?, ?, NOW())',
      [req.user.id, 'reset_password', JSON.stringify({ reset_user_id: userId })]
    );

    res.json(formatResponse(true, `Password reset successfully for user ID ${userId}`));
  } catch (err) {
    next(err);
  }
}


async function listUsers(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const [users] = await pool.query(
      `SELECT id, name, email, role, last_login_at, is_active, created_at, updated_at
       FROM users
       WHERE role != 'superadmin'
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    const [totalCount] = await pool.query(
      `SELECT COUNT(*) as total FROM users WHERE role != 'superadmin'`
    );
    const total = totalCount[0].total;

    const response = {
      data: users,
      page,
      totalPages: Math.ceil(total / limit),
      total,
    };

    res.json(formatResponse(true, 'Users fetched successfully', response));
  } catch (err) {
    next(err);
  }
}

async function fetchUserLogs(req, res, next) {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json(formatResponse(false, 'userId is required'));

    const [logs] = await pool.query(
      'SELECT id, action, metadata, created_at FROM user_logs WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    res.json(formatResponse(true, 'User logs fetched successfully', logs));
  } catch (err) {
    next(err);
  }
}

async function listSystemLogs(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 50;
    const offset = (page - 1) * limit;

    // Step 1: Get total count (for pagination metadata)
    const [countResult] = await pool.query(`
      SELECT COUNT(*) AS total FROM (
        SELECT al.id FROM activity_logs al
        JOIN users u ON u.id = al.user_id
        UNION ALL
        SELECT ul.id FROM user_logs ul
        JOIN users u ON u.id = ul.user_id
      ) AS combined
    `);
    const totalLogs = countResult[0].total;
    const totalPages = Math.ceil(totalLogs / limit);

    // Step 2: Fetch combined, sorted, and paginated logs from DB
    const [combinedRows] = await pool.query(`
      SELECT * FROM (
        SELECT 
          al.id,
          al.user_id,
          u.name AS username,
          u.role AS usertype,
          al.related_type,
          al.event_type,
          al.file_name,
          al.file_path,
          al.status,
          al.message,
          al.started_at,
          al.completed_at,
          al.created_at,
          NULL AS metadata,
          'activity' AS log_source
        FROM activity_logs al
        JOIN users u ON u.id = al.user_id

        UNION ALL

        SELECT 
          ul.id,
          ul.user_id,
          u.name AS username,
          u.role AS usertype,
          NULL AS related_type,
          ul.action AS event_type,
          NULL AS file_name,
          NULL AS file_path,
          NULL AS status,
          NULL AS message,
          NULL AS started_at,
          NULL AS completed_at,
          ul.created_at,
          ul.metadata,
          'user' AS log_source
        FROM user_logs ul
        JOIN users u ON u.id = ul.user_id
      ) AS combined
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `, [limit, offset]);

    // Step 3: Normalize and enrich logs (e.g., generate description)
    const normalizedLogs = combinedRows.map(log => {
      let description = '';
      if (log.log_source === 'activity') {
        switch (log.event_type) {
          case 'created': description = `Export task created (${log.related_type})`; break;
          case 'started': description = `Export started for ${log.related_type}`; break;
          case 'completed': description = `Export completed successfully (${log.file_name || 'No file'})`; break;
          case 'downloaded': description = `File downloaded: ${log.file_name}`; break;
          case 'uploaded': description = `File uploaded: ${log.file_name}`; break;
          case 'validated': description = `File validated (${log.file_name || 'No name'})`; break;
          case 'inserted': description = `Data inserted from upload (${log.upload_type || 'N/A'})`; break;
          case 'failed': description = `Operation failed for ${log.related_type}`; break;
          default: description = `Activity: ${log.event_type}`;
        }
      } else if (log.log_source === 'user') {
        switch (log.event_type) {
          case 'create_user': description = 'A new user account was created'; break;
          case 'update_user': description = 'User details updated'; break;
          case 'delete_user': description = 'A user account was deleted'; break;
          case 'reset_password': description = 'Password reset performed'; break;
          default: description = `User action: ${log.event_type}`;
        }
      }

      return {
        id: log.id,
        user_id: log.user_id,
        username: log.username,
        usertype: log.usertype,
        description,
        action: log.event_type,
        file_path: log.file_path || null,
        log_source: log.log_source,
        created_at: log.created_at // already from DB, no fallback needed
      };
    });

    res.json(formatResponse(true, 'System logs fetched successfully', {
      data: normalizedLogs,
      page,
      totalPages,
      total: totalLogs
    }));

  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/logs/download/:id
 * Download the file linked to the activity log (by id).
 */
async function downloadLogFile(req, res, next) {
  try {
    const { id } = req.query; // using query parameter

    if (!id) return res.status(400).json(formatResponse(false, 'id query parameter is required'));

    const [rows] = await pool.query(
      `SELECT file_name, file_path FROM activity_logs WHERE id = ? LIMIT 1`,
      [id]
    );

    if (rows.length === 0)
      return res.status(404).json(formatResponse(false, 'Log entry not found'));

    const { file_name, file_path } = rows[0];
    if (!file_path)
      return res.status(400).json(formatResponse(false, 'No file path associated with this log'));

    const resolvedPath = path.resolve(file_path);
    if (!fs.existsSync(resolvedPath))
      return res.status(404).json(formatResponse(false, 'File not found on server'));

    // Set headers to ensure CSV download
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${file_name || path.basename(resolvedPath)}"`
    );

    // Send the file
    res.download(resolvedPath, file_name || path.basename(resolvedPath), err => {
      if (err) next(err);
    });

  } catch (err) {
    next(err);
  }
}

async function exportLogs(req, res, next) {
  try {
    const { file_name, from, to } = req.body;
    let { types = "all", activityType = "all" } = req.body;

    // --- Normalize inputs --- //
    if (Array.isArray(types)) types = types.join(",");
    else if (typeof types !== "string") types = "all";
    types = types.trim().toLowerCase();
    activityType = (activityType || "all").toString().trim().toLowerCase();

    // --- Validate dates --- //
    if (!from || !to) {
      return res.status(400).json({
        success: false,
        message: "Date range (from, to) is required",
      });
    }
    const fromDate = new Date(from);
    const toDate = new Date(to);
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    // --- Role filter --- //
    let roleCondition = "";
    let roleParams = [];
    if (types !== "all" && types !== "") {
      const typeList = types.split(",").map(t => t.trim());
      roleCondition = `AND u.role IN (${typeList.map(() => "?").join(",")})`;
      roleParams.push(...typeList);
    }

    let allLogs = [];

    // --- Handle activityType --- //
    if (activityType === "login") {
      // Fetch only user_logs
      const [userLogs] = await pool.query(
        `
        SELECT ul.id, ul.user_id, u.name AS username, u.role AS usertype,
               ul.action AS event_type, ul.metadata, ul.created_at
        FROM user_logs ul
        JOIN users u ON u.id = ul.user_id
        WHERE ul.created_at BETWEEN ? AND ?
        ${roleCondition} AND ul.action = 'login'
        ORDER BY ul.created_at DESC
        `,
        [fromDate, toDate, ...roleParams]
      );

      allLogs = userLogs.map(log => ({
        id: log.id,
        user_id: log.user_id,
        username: log.username,
        usertype: log.usertype,
        action: log.event_type,
        message: log.metadata || "",
        file_name: "",
        created_at: log.created_at,
        actions: "",
      }));

    } else if (activityType === "upload" || activityType === "exported") {
      // Fetch only activity_logs
      const [activityLogs] = await pool.query(
        `
        SELECT al.id, al.user_id, u.name AS username, u.role AS usertype,
               al.related_type, al.event_type, al.file_name, al.file_path,
               al.status, al.message, al.created_at
        FROM activity_logs al
        JOIN users u ON u.id = al.user_id
        WHERE al.created_at BETWEEN ? AND ? 
          ${roleCondition} AND al.related_type = ?
        ORDER BY al.created_at DESC
        `,
        [fromDate, toDate, ...roleParams, activityType]
      );

      allLogs = activityLogs.map(log => ({
        id: log.id,
        user_id: log.user_id,
        username: log.username,
        usertype: log.usertype,
        action: log.event_type,
        related_type: log.related_type,
        message: log.message || "",
        file_name: log.file_name || "",
        created_at: log.created_at,
        actions: log.file_path
          ? `${baseUrl}/api/superadmin/systemlogs/download?id=${log.id}`
          : "",
      }));

    } else {
      // activityType === "all" → merge both tables
      const [activityLogs] = await pool.query(
        `
        SELECT al.id, al.user_id, u.name AS username, u.role AS usertype,
               al.related_type, al.event_type, al.file_name, al.file_path,
               al.status, al.message, al.created_at
        FROM activity_logs al
        JOIN users u ON u.id = al.user_id
        WHERE al.created_at BETWEEN ? AND ? ${roleCondition}
        ORDER BY al.created_at DESC
        `,
        [fromDate, toDate, ...roleParams]
      );

      const [userLogs] = await pool.query(
        `
        SELECT ul.id, ul.user_id, u.name AS username, u.role AS usertype,
               ul.action AS event_type, ul.metadata, ul.created_at
        FROM user_logs ul
        JOIN users u ON u.id = ul.user_id
        WHERE ul.created_at BETWEEN ? AND ? ${roleCondition}
        ORDER BY ul.created_at DESC
        `,
        [fromDate, toDate, ...roleParams]
      );

      allLogs = [
        ...activityLogs.map(log => ({
          id: log.id,
          user_id: log.user_id,
          username: log.username,
          usertype: log.usertype,
          action: log.event_type,
          related_type: log.related_type,
          message: log.message || "",
          file_name: log.file_name || "",
          created_at: log.created_at,
          actions: log.file_path
            ? `${baseUrl}/api/superadmin/systemlogs/download?id=${log.id}`
            : "",
        })),
        ...userLogs.map(log => ({
          id: log.id,
          user_id: log.user_id,
          username: log.username,
          usertype: log.usertype,
          action: log.event_type,
          message: log.metadata || "",
          file_name: "",
          created_at: log.created_at,
          actions: "",
        }))
      ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    if (allLogs.length === 0) {
      return res.status(404).json({ success: false, message: "No logs found for the given filters" });
    }

    // --- Filename logic --- //
    const finalFileName = file_name?.trim().endsWith(".csv") || file_name?.trim().includes(".")
      ? file_name.trim()
      : `${file_name?.trim() || "logs_export_" + Date.now()}.csv`;

    // --- Stream CSV output --- //
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="${finalFileName}"`);

    const passThrough = new PassThrough();
    csv.write(allLogs, { headers: true }).pipe(passThrough);
    passThrough.pipe(res);

  } catch (err) {
    console.error("🔥 Error exporting logs:", err);
    next(err);
  }
}



module.exports = { 
  createUser,
  updateUser,
  deleteUser,
  resetPassword,
  listUsers,
  fetchUserLogs,
  listSystemLogs,
  downloadLogFile,
  exportLogs  
};