const express = require('express');
const router = express.Router();
const multer = require('multer');
const csrf = require('csurf');
const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  },
});

const {
  uploadCompanies,
  uploadContacts,
  getUploadProgress,
  getStats,
  downloadUpload,
  listUploads,
  getGrowthPerformance,
  getIndustryDistribution,
  getUserUploadSummary,
  updateContacts,
  updateCompanies
} = require('../controllers/adminController');

const { requireAuth } = require('../middlewares/authMiddleware');

// Multer setup
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 500 * 1024 * 1024 } // 500MB limit
});

// ----------------------
// Insert
// ----------------------
router.post('/contacts', requireAuth, csrfProtection, upload.single('file'), uploadContacts);
router.post('/companies', requireAuth, csrfProtection, upload.single('file'), uploadCompanies);

//update
router.post('/updatecontacts', requireAuth, csrfProtection, upload.single('file'), updateContacts);
router.post('/updatecompanies', requireAuth, csrfProtection, upload.single('file'), updateCompanies);
// ----------------------
// Upload progress route (GET) — no CSRF needed
// ----------------------
router.get('/progress/:table', requireAuth,csrfProtection, getUploadProgress);
router.get('/stats',requireAuth,csrfProtection,getStats);

// Get list of previous uploads for the user
router.get("/uploads", requireAuth,csrfProtection, listUploads);
router.get("/uploads/download/:logId", requireAuth,csrfProtection, downloadUpload);
router.get('/upload-summary', requireAuth,csrfProtection, getUserUploadSummary);


router.get('/stats/industry-distribution', requireAuth,csrfProtection, getIndustryDistribution);
router.get('/stats/growth-performance', requireAuth,csrfProtection, getGrowthPerformance);

module.exports = router;


/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin operations for uploading and managing companies and contacts
 */

/**
 * @swagger
 * /contacts:
 *   post:
 *     summary: Upload a CSV file containing contact data
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               action_type:
 *                 type: string
 *                 enum: [insert, update]
 *                 example: insert
 *     responses:
 *       200:
 *         description: Contacts uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 message: { type: string }
 *                 log_id: { type: integer }
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /companies:
 *   post:
 *     summary: Upload a CSV file containing company data
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               action_type:
 *                 type: string
 *                 enum: [insert, update]
 *                 example: insert
 *     responses:
 *       200:
 *         description: Companies uploaded successfully
 *       400:
 *         description: Invalid CSV file
 */
/**
 * @swagger
 * /updatecontacts:
 *   post:
 *     summary: Update existing contact data using a CSV file
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Contacts updated successfully
 *       500:
 *         description: Internal error
 */
/**
 * @swagger
 * /updatecompanies:
 *   post:
 *     summary: Update existing company data using a CSV file
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Companies updated successfully
 *       500:
 *         description: Internal error
 */
/**
 * @swagger
 * /progress/{table}:
 *   get:
 *     summary: Get CSV upload progress
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: table
 *         schema:
 *           type: string
 *           enum: [contacts, companies]
 *         required: true
 *         description: Table name for which progress is tracked
 *     responses:
 *       200:
 *         description: Returns inserted record count
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 inserted: { type: integer }
 */
/**
 * @swagger
 * /stats:
 *   get:
 *     summary: Get dashboard statistics
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Summary of company and contact stats
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Stats'
 */
/**
 * @swagger
 * /stats/industry-distribution:
 *   get:
 *     summary: Get industry distribution stats for companies and contacts
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Distribution data returned
 */
/**
 * @swagger
 * /stats/growth-performance:
 *   get:
 *     summary: Get upload growth data
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: interval
 *         schema:
 *           type: string
 *           enum: [daily, weekly, monthly, yearly]
 *         description: Time interval for growth stats
 *     responses:
 *       200:
 *         description: Growth statistics
 */
/**
 * @swagger
 * /uploads:
 *   get:
 *     summary: List all uploads for current user
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 50 }
 *     responses:
 *       200:
 *         description: Paginated upload log list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/UploadLog'
 */
/**
 * @swagger
 * /uploads/download/{logId}:
 *   get:
 *     summary: Download uploaded CSV file
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: logId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Upload log ID
 *     responses:
 *       200:
 *         description: CSV file download
 *       404:
 *         description: File not found
 */
/**
 * @swagger
 * /upload-summary:
 *   get:
 *     summary: Get summary of user uploads and total records
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Summary stats of user's uploads
 */


// for /contacts
/**
 * @swagger
 * /contacts:
 *   post:
 *     summary: Upload a CSV file containing contact data
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: CSV file with contacts
 *               action_type:
 *                 type: string
 *                 enum: [insert, update]
 *                 description: Action to perform — insert new records or update existing
 *     responses:
 *       200:
 *         description: Contacts uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 inserted_records: { type: integer }
 *                 duplicates_skipped: { type: integer }
 *                 log_id: { type: integer }
 *       400:
 *         description: Invalid CSV structure
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error: { type: string, example: "Missing required column: email" }
 *       500:
 *         description: Server or database error
 *     examples:
 *       csv_row:
 *         summary: Example Contact CSV Row
 *         value:
 *           - $ref: '#/components/schemas/ContactRow'
 */

//For /companies
/**
 * @swagger
 * /companies:
 *   post:
 *     summary: Upload a CSV file containing company data
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: CSV file with company data
 *               action_type:
 *                 type: string
 *                 enum: [insert, update]
 *                 example: insert
 *     responses:
 *       200:
 *         description: Companies uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 inserted_records: { type: integer }
 *                 duplicates_skipped: { type: integer }
 *                 log_id: { type: integer }
 *       400:
 *         description: Invalid CSV header or data mismatch
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error: { type: string, example: "Column header mismatch: expected 8 columns got 10" }
 *       500:
 *         description: Internal processing error
 *     examples:
 *       csv_row:
 *         summary: Example Company CSV Row
 *         value:
 *           - $ref: '#/components/schemas/CompanyRow'
 */
