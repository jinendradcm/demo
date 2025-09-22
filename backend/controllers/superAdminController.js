// controllers/superAdminController.js
const db = require('../models');

/**
 * Get all users in the system (with role & status).
 */
async function getAllUsers(req, res) {
  try {
    const users = await db.User.findAll({
      attributes: ['id', 'name', 'email', 'role', 'is_active', 'last_login_at'],
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
}

/**
 * Promote a user to admin.
 */
async function promoteToAdmin(req, res) {
  try {
    const { userId } = req.params;
    const user = await db.User.findByPk(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.role = 'admin';
    await user.save();

    res.json({ message: `${user.email} promoted to admin` });
  } catch (err) {
    res.status(500).json({ error: 'Failed to promote user' });
  }
}

/**
 * Demote an admin back to user.
 */
async function demoteToUser(req, res) {
  try {
    const { userId } = req.params;
    const user = await db.User.findByPk(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.role !== 'admin') return res.status(400).json({ error: 'User is not an admin' });

    user.role = 'user';
    await user.save();

    res.json({ message: `${user.email} demoted to user` });
  } catch (err) {
    res.status(500).json({ error: 'Failed to demote user' });
  }
}

/**
 * Delete a company (and optionally cascade delete users).
 */
async function deleteCompany(req, res) {
  try {
    const { companyId } = req.params;
    const company = await db.Company.findByPk(companyId);
    if (!company) return res.status(404).json({ error: 'Company not found' });

    await company.destroy();
    res.json({ message: 'Company deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete company' });
  }
}

module.exports = { getAllUsers, promoteToAdmin, demoteToUser, deleteCompany };
