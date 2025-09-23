const express = require('express');
const router = express.Router();
const csrf = require('csurf'); // 🆕
const csrfProtection = csrf({ cookie: true }); // 🆕

const authCtrl = require('../controllers/authController');
const { requireAuth } = require('../middlewares/authMiddleware');

// Public (no CSRF required)
router.post('/login', authCtrl.login);
router.post('/refresh', authCtrl.refresh);

// Protected with CSRF
router.post('/logout', requireAuth, csrfProtection, authCtrl.logout); // 🆕
router.get('/verify', requireAuth, csrfProtection, authCtrl.verify); // 🆕

// 2FA (superadmin only) - with CSRF
router.post('/2fa/verify', csrfProtection, authCtrl.verify2fa); // 🆕
router.post('/change-password', csrfProtection, authCtrl.changePassword);

module.exports = router;