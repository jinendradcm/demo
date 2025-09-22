// controllers/adminController.js
const db = require('../models');

/**
 * Get all companies with their basic info.
 */
async function getCompanies(req, res) {
  try {
    const companies = await db.Company.findAll({
      attributes: ['id', 'name', 'domain', 'industry', 'size', 'created_at'],
    });
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch companies' });
  }
}

/**
 * Get users of a specific company.
 */
async function getCompanyUsers(req, res) {
  try {
    const { companyId } = req.params;
    const users = await db.User.findAll({
      where: { company_id: companyId },
      attributes: ['id', 'name', 'email', 'role', 'is_active', 'last_login_at'],
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch company users' });
  }
}

/**
 * Deactivate a user inside a company.
 */
async function deactivateUser(req, res) {
  try {
    const { userId } = req.params;
    const user = await db.User.findByPk(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.is_active = false;
    await user.save();

    res.json({ message: 'User deactivated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to deactivate user' });
  }
}

module.exports = { getCompanies, getCompanyUsers, deactivateUser };
