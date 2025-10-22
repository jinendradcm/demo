const express = require('express');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');
const {
    searchCompanies,
    searchUsers,
    exportData,
    getProfile,
    updateProfile,
} = require('../controllers/userController');

const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

const router = express.Router();

// normal users + admins + superadmins can access
router.use(requireAuth);

router.get('/companies', csrfProtection, searchCompanies);
router.get('/users', csrfProtection, searchUsers);
router.get('/export', csrfProtection, exportData);

router.get('/me', csrfProtection, getProfile);
router.put('/me', csrfProtection, updateProfile);

module.exports = router;



/**
 * @swagger
 * tags:
 *   - name: User
 *     description: User operations - Profile management, search, and data export
 */

// normal users + admins + superadmins can access
router.use(requireAuth);

/**
 * @swagger
 * /api/user/companies:
 *   get:
 *     summary: Search companies with filters
 *     description: |
 *       Search companies with various filters similar to Apollo.io functionality.
 *       Accessible by all authenticated users (users, admins, superadmins).
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /api/csrf-token
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter by company name (partial match, case-insensitive)
 *       - in: query
 *         name: domain
 *         schema:
 *           type: string
 *         description: Filter by company domain (partial match, case-insensitive)
 *       - in: query
 *         name: industry
 *         schema:
 *           type: string
 *         description: Filter by specific industry
 *       - in: query
 *         name: size
 *         schema:
 *           type: string
 *         description: Filter by company size bracket
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: Companies search results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 150
 *                   description: Total number of companies matching filters
 *                 page:
 *                   type: integer
 *                   example: 1
 *                   description: Current page number
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Company'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         description: Server error during search
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */


/**
 * @swagger
 * /api/user/users:
 *   get:
 *     summary: Search users/contacts with filters
 *     description: |
 *       Search users and contacts with various filters.
 *       Returns safe user data without sensitive information.
 *       Accessible by all authenticated users.
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /api/csrf-token
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter by user name (partial match, case-insensitive)
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         description: Filter by email address (partial match, case-insensitive)
 *       - in: query
 *         name: company_id
 *         schema:
 *           type: integer
 *         description: Filter by company ID
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum: [user, admin, superadmin]
 *         description: Filter by user role
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: Users search results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 75
 *                   description: Total number of users matching filters
 *                 page:
 *                   type: integer
 *                   example: 1
 *                   description: Current page number
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SafeUser'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         description: Server error during search
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */


/**
 * @swagger
 * /api/user/export:
 *   get:
 *     summary: Export data to CSV
 *     description: |
 *       Export companies or users data to CSV format.
 *       Includes export logging and automatic file cleanup.
 *       Accessible by all authenticated users.
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /api/csrf-token
 *       - in: query
 *         name: type
 *         required: true
 *         schema:
 *           type: string
 *           enum: [companies, users]
 *         description: Type of data to export
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 5000
 *           default: 5000
 *         description: Maximum number of records to export
 *     responses:
 *       200:
 *         description: CSV file download
 *         content:
 *           text/csv:
 *             schema:
 *               type: string
 *               format: binary
 *         headers:
 *           Content-Disposition:
 *             schema:
 *               type: string
 *             example: "attachment; filename=\"companies-export-1234567890.csv\""
 *           Content-Type:
 *             schema:
 *               type: string
 *             example: "text/csv"
 *       400:
 *         description: Invalid export type
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               invalid_type:
 *                 summary: Invalid export type
 *                 value:
 *                   error: "Invalid export type"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         description: Export failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/user/me:
 *   get:
 *     summary: Get current user profile
 *     description: |
 *       Retrieve the current authenticated user's profile information.
 *       Returns safe user data without sensitive information.
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SafeUser'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */


/**
 * @swagger
 * /api/user/me:
 *   put:
 *     summary: Update current user profile
 *     description: |
 *       Update the current authenticated user's profile information.
 *       Currently supports updating the user's name.
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /api/csrf-token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Smith"
 *                 description: Updated full name
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Profile updated successfully"
 *                 user:
 *                   $ref: '#/components/schemas/SafeUser'
 *       400:
 *         description: Missing required field
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               missing_name:
 *                 summary: Name is required
 *                 value:
 *                   error: "Name is required"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         description: Failed to update profile
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */