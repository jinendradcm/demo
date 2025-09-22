const express = require('express');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');
const { getAllUsers, promoteToAdmin, demoteToUser, deleteCompany } = require('../controllers/superAdminController');

const router = express.Router();

router.use(requireAuth, requireRole('superadmin')); // only superadmins allowed

router.get('/users', getAllUsers);
router.put('/users/:userId/promote', promoteToAdmin);
router.put('/users/:userId/demote', demoteToUser);
router.delete('/companies/:companyId', deleteCompany);

module.exports = router;
