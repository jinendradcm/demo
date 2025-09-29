// // services/userService.js
// const { User } = require('../models');

// async function findByEmail(email, opts = {}) {
//   return User.scope('withSecrets').findOne({ where: { email }, ...opts });
// }

// async function findById(id, opts = {}) {
//   return User.findByPk(id, opts);
// }

// async function createUser({ name, email, passwordHash, role = 'user' }) {
//   return User.create({ name, email, password_hash: passwordHash, role, must_change_password: role === 'superadmin' });
// }

// module.exports = { findByEmail, findById, createUser };

// services/userService.js
const pool = require('../config/dbPool');
const { comparePassword, hashPassword } = require('../utils/crypto');

/**
 * Find user by email
 */
async function findByEmail(email) {
  const [rows] = await pool.query(
    'SELECT * FROM users WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

/**
 * Find user by ID
 */
async function findById(id) {
  const [rows] = await pool.query(
    'SELECT * FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

/**
 * Create a new user
 */
async function createUser({ name, email, password, role = 'user' }) {
  const passwordHash = await hashPassword(password);

  const [result] = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, must_change_password, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
    [name, email, passwordHash, role, role === 'superadmin']
  );

  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
  return rows[0];
}

/**
 * Update user details (only name and role)
 */
async function updateUser(userId, { name, role }) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
  const user = rows[0];
  if (!user) throw new Error('User not found');

  await pool.query(
    `UPDATE users SET name = COALESCE(?, name), role = COALESCE(?, role), updated_at = NOW()
     WHERE id = ?`,
    [name || null, role || null, userId]
  );

  const [updated] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
  return updated[0];
}

/**
 * Delete user
 */
async function deleteUser(userId) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
  if (!rows[0]) throw new Error('User not found');

  await pool.query('DELETE FROM users WHERE id = ?', [userId]);
  return { message: 'User deleted successfully' };
}

/**
 * Reset password with old password check
 */
async function resetPassword(userId, oldPassword, newPassword) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
  const user = rows[0];
  if (!user) throw new Error('User not found');

  const match = await comparePassword(oldPassword, user.password_hash);
  if (!match) throw new Error('Old password is incorrect');

  const newHash = await hashPassword(newPassword);

  await pool.query(
    `UPDATE users SET password_hash = ?, must_change_password = 0, updated_at = NOW()
     WHERE id = ?`,
    [newHash, userId]
  );

  return { message: 'Password reset successfully' };
}

module.exports = {
  findByEmail,
  findById,
  createUser,
  updateUser,
  deleteUser,
  resetPassword,
};
