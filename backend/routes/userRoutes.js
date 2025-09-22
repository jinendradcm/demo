const express = require('express');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');
const {
  searchCompanies,
  searchUsers,
  exportData,
  getProfile,
  updateProfile,
} = require('../controllers/userController');

const router = express.Router();

// normal users + admins + superadmins can access
router.use(requireAuth);

router.get('/companies', searchCompanies);
router.get('/users', searchUsers);
router.get('/export', exportData);

router.get('/me', getProfile);
router.put('/me', updateProfile);

module.exports = router;
