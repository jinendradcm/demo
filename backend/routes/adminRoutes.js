const express = require('express');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');
const { getCompanies, getCompanyUsers, deactivateUser } = require('../controllers/adminController');

const router = express.Router();

router.use(requireAuth, requireRole('admin')); // only admins allowed

router.get('/companies', getCompanies);
router.get('/companies/:companyId/users', getCompanyUsers);
router.put('/users/:userId/deactivate', deactivateUser);

module.exports = router;
