// services/userService.js
const { User } = require('../models');

async function findByEmail(email, opts = {}) {
  return User.scope('withSecrets').findOne({ where: { email }, ...opts });
}

async function findById(id, opts = {}) {
  return User.findByPk(id, opts);
}

async function createUser({ name, email, passwordHash, role = 'user' }) {
  return User.create({ name, email, password_hash: passwordHash, role, must_change_password: role === 'superadmin' });
}

module.exports = { findByEmail, findById, createUser };
