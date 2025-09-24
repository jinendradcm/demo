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
const { User } = require('../models');
const { comparePassword } = require('../utils/crypto');

/**
 * Find user by email
 */
async function findByEmail(email, opts = {}) {
  return User.scope('withSecrets').findOne({ where: { email }, ...opts });
}

/**
 * Find user by ID
 */
async function findById(id, opts = {}) {
  return User.findByPk(id, opts);
}

/**
 * Create a new user
 * Password will be auto-hashed by Sequelize hook
 */
async function createUser({ name, email, password, role = 'user' }) {
  return User.create({
    name,
    email,
    password_hash: password,
    role,
    must_change_password: role === 'superadmin'
  });
}

/**
 * Update user details (only name and role)
 */
async function updateUser(userId, { name, role }) {
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found');

  if (name) user.name = name;
  if (role) user.role = role;

  await user.save();
  return user;
}

/**
 * Delete user
 */
async function deleteUser(userId) {
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found');
  await user.destroy();
  return { message: 'User deleted successfully' };
}

/**
 * Reset password with old password check
 */
async function resetPassword(userId, oldPassword, newPassword) {
  const user = await User.scope('withSecrets').findByPk(userId);
  if (!user) throw new Error('User not found');

  const match = await comparePassword(oldPassword, user.password_hash);
  if (!match) throw new Error('Old password is incorrect');

  user.password_hash = newPassword; // will be auto-hashed by Sequelize hook
  user.must_change_password = false;
  await user.save();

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
