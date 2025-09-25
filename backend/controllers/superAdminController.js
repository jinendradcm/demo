// controllers/superAdminController.js
const userService = require('../services/userService');
const { formatResponse } = require('../utils/responseFormatter');
const { ActivityLog}  = require('../models/ActivityLog');

/**
 * Create a new user (admin or user)
 */
async function createUser(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json(formatResponse(false, 'All fields are required'));
    }

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json(formatResponse(false, 'Invalid role'));
    }

    const user = await userService.createUser({ name, email, password, role });
    await ActivityLog.logActivity(req.user.id, `Created ${role} account for ${email}`, req);

    res.json(formatResponse(true, 'User created successfully', user.toSafeJSON()));
  } catch (err) {
    next(err);
  }
}

/**
 * Update user details (only name and role)
 */
async function updateUser(req, res, next) {
  try {
    const { userId, name, role } = req.body;
    if (!userId) return res.status(400).json(formatResponse(false, 'userId is required'));

    const user = await userService.updateUser(userId, { name, role });
    await ActivityLog.logActivity(req.user.id, `Updated user ${user.email}`, req);

    res.json(formatResponse(true, 'User updated successfully', user.toSafeJSON()));
  } catch (err) {
    next(err);
  }
}

/**
 * Delete user
 */
async function deleteUser(req, res, next) {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json(formatResponse(false, 'userId is required'));

    const result = await userService.deleteUser(userId);
    await ActivityLog.logActivity(req.user.id, `Deleted user ID ${userId}`, req);

    res.json(formatResponse(true, result.message));
  } catch (err) {
    next(err);
  }
}

/**
 * Reset user password (oldPassword + newPassword)
 */
async function resetPassword(req, res, next) {
  try {
    const { userId, oldPassword, newPassword } = req.body;
    if (!userId || !oldPassword || !newPassword) {
      return res.status(400).json(formatResponse(false, 'userId, oldPassword and newPassword are required'));
    }

    const result = await userService.resetPassword(userId, oldPassword, newPassword);
    await ActivityLog.logActivity(req.user.id, `Reset password for user ID ${userId}`, req);

    res.json(formatResponse(true, result.message));
  } catch (err) {
    next(err);
  }
}
 
module.exports = {
  createUser,
  updateUser,
  deleteUser,
  resetPassword
};
