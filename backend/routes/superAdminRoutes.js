const express = require('express');
const router = express.Router();
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

const superAdminCtrl = require('../controllers/superAdminController');
const { requireAuth, requireSuperAdmin } = require('../middlewares/authMiddleware');

// ----------------------
// User CRUD routes
// ----------------------
// CSRF protection required for all POST/PUT/DELETE
router.post('/users/create', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.createUser);
router.put('/users/update', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.updateUser);
router.delete('/users/delete', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.deleteUser);
router.post('/users/reset-password', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.resetPassword);

// ----------------------
// Users list (GET, no CSRF needed)
// ----------------------
router.get('/users/list', requireAuth, requireSuperAdmin,csrfProtection, superAdminCtrl.listUsers);

// ----------------------
// User logs routes (GET, no CSRF needed)
// ----------------------
router.get('/users/logs', requireAuth, requireSuperAdmin, superAdminCtrl.fetchUserLogs);

router.get('/systemlogs',requireAuth,requireSuperAdmin,csrfProtection,superAdminCtrl.listSystemLogs);
router.get('/systemlogs/download', requireAuth, requireSuperAdmin,csrfProtection, superAdminCtrl.downloadLogFile);

router.post('/systemlogs/exportlogs',requireAuth,requireSuperAdmin,csrfProtection,superAdminCtrl.exportLogs);
module.exports = router;
