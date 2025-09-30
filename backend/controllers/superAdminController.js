const pool = require('../config/dbPool');
const { formatResponse } = require('../utils/responseFormatter');
const { hashPassword, comparePassword } = require('../utils/crypto');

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

module.exports = {
  createUser,
  updateUser,
  deleteUser,
  resetPassword,
  listUsers,
  fetchUserLogs,
};
