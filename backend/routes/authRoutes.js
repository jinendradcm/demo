const express = require('express');
const router = express.Router();
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

const authCtrl = require('../controllers/authController');
const { requireAuth } = require('../middlewares/authMiddleware');

// CSRF token endpoint
router.get('/csrf-token', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// Public routes (CSRF not required)
router.post('/login', authCtrl.login);
router.post('/refresh', authCtrl.refresh); // token read from cookie
router.post('/2fa/verify', authCtrl.verify2fa);

// Protected routes (CSRF required)
router.post('/logout', requireAuth, csrfProtection, authCtrl.logout);
router.get('/verify', requireAuth, csrfProtection, authCtrl.verify);

module.exports = router;
