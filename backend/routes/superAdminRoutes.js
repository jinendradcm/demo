// routes/superAdminRoutes.js
const express = require('express');
const router = express.Router();
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

const superAdminCtrl = require('../controllers/superAdminController');
const { requireAuth, requireSuperAdmin } = require('../middlewares/authMiddleware');

// Superadmin-only routes with CSRF protection
router.post('/users/create', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.createUser);
router.put('/users/update', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.updateUser);
router.delete('/users/delete', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.deleteUser);
router.post('/users/reset-password', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.resetPassword);

//fetch activity logs
// POST version for logs
router.post('/logs', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.getLogs);


module.exports = router;
