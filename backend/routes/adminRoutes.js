const express = require('express');
const router = express.Router();
const multer = require('multer');
const csrf = require('csurf');

const csrfProtection = csrf({ cookie: true });

const {
  uploadCompanies,
  uploadContacts,
  getUploadProgress
} = require('../controllers/adminController');

const { requireAuth } = require('../middlewares/authMiddleware');

// Multer setup
const upload = multer({ dest: 'uploads/' });

// ----------------------
// Upload CSV routes (POST) — require CSRF
// ----------------------
router.post('/contacts', requireAuth, csrfProtection, upload.single('file'), uploadContacts);
router.post('/companies', requireAuth, csrfProtection, upload.single('file'), uploadCompanies);

// ----------------------
// Upload progress route (GET) — no CSRF needed
// ----------------------
router.get('/progress/:table', requireAuth, getUploadProgress);

module.exports = router;
