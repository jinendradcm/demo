// routes/exportRoutes.js
const express = require("express");
const router = express.Router();
const {createExport,listExports,getExportProgress,downloadExport} = require("../controllers/exportController");
const { requireAuth } = require('../middlewares/authMiddleware');

// Add individual CSRF protection if needed
const csrf = require("csurf");
const csrfProtection = csrf({ cookie: true });

// Create a new export job
router.post("/create",csrfProtection,requireAuth, createExport);

// List all exports for a user
router.get("/list",requireAuth,csrfProtection, listExports);

// Get export progress
router.get("/progress/:id",requireAuth,csrfProtection,getExportProgress);

// Download completed export
router.get("/download/:id",requireAuth,csrfProtection, downloadExport);

module.exports = router;
