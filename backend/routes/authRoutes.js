const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/authController');
const { requireAuth } = require('../middlewares/authMiddleware');

// Public
router.post('/login', authCtrl.login);
router.post('/refresh', authCtrl.refresh);

// Protected
router.post('/logout', requireAuth, authCtrl.logout);
router.get('/verify', requireAuth, authCtrl.verify);

// 2FA (superadmin only)
router.post('/2fa/verify', authCtrl.verify2fa);

module.exports = router;
