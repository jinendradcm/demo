const express = require('express');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');
const {
  searchCompanies,
  searchUsers,
  exportData,
  getProfile,
  updateProfile,
} = require('../controllers/userController');

const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

const router = express.Router();

// normal users + admins + superadmins can access
router.use(requireAuth);

router.get('/companies',csrfProtection, searchCompanies);
router.get('/users',csrfProtection, searchUsers);
router.get('/export',csrfProtection, exportData);

router.get('/me',csrfProtection, getProfile);
router.put('/me',csrfProtection, updateProfile);

module.exports = router;
