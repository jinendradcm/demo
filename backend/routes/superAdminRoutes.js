const express = require('express');
const router = express.Router();
const csrf = require('csurf');
const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  },
});
const superAdminCtrl = require('../controllers/superAdminController');
const automationCtrl = require('../controllers/automationController');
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
router.get('/users/list', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.listUsers);

// ----------------------
// User logs routes (GET, no CSRF needed)
// ----------------------
router.get('/users/logs', requireAuth, requireSuperAdmin, superAdminCtrl.fetchUserLogs);

router.get('/systemlogs', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.listSystemLogs);
router.get('/systemlogs/download', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.downloadLogFile);

router.post('/systemlogs/exportlogs', requireAuth, requireSuperAdmin, csrfProtection, superAdminCtrl.exportLogs);

// ----------------------
// Automation routes
// ----------------------
router.get('/automation/job', requireAuth, requireSuperAdmin, automationCtrl.getJobStatus);
router.post('/automation/job/start', requireAuth, requireSuperAdmin, csrfProtection, automationCtrl.startJob);
router.post('/automation/job/stop', requireAuth, requireSuperAdmin, csrfProtection, automationCtrl.stopJob);
router.post('/automation/job/pause', requireAuth, requireSuperAdmin, csrfProtection, automationCtrl.pauseJob);
router.get('/automation/job/logs', requireAuth, requireSuperAdmin, automationCtrl.getJobLogs);
router.patch('/automation/job/concurrency', requireAuth, requireSuperAdmin, csrfProtection, automationCtrl.updateConcurrency);
router.get('/automation/resources', requireAuth, requireSuperAdmin, automationCtrl.getResourceUsage);

module.exports = router;





/**
 * @swagger
 * tags:
 *   - name: SuperAdmin
 *     description: Super administrator operations - User management and system logs
 */

// ----------------------
// User CRUD routes
// ----------------------

/**
 * @swagger
 * /api/superadmin/users/create:
 *   post:
 *     summary: Create a new user (Admin or Regular User)
 *     description: |
 *       Create a new user account with specified role. Only accessible by superadmin users.
 *       Passwords are automatically hashed before storage.
 *     tags: [SuperAdmin]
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
 *               - email
 *               - password
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Doe"
 *                 description: Full name of the user
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "john.doe@example.com"
 *                 description: User's email address (must be unique)
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "securePassword123"
 *                 description: User's password (will be hashed)
 *               role:
 *                 type: string
 *                 enum: [user, admin]
 *                 example: "admin"
 *                 description: User role - 'user' or 'admin'
 *     responses:
 *       200:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "User created successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 5
 *                     name:
 *                       type: string
 *                       example: "John Doe"
 *                     email:
 *                       type: string
 *                       example: "john.doe@example.com"
 *                     role:
 *                       type: string
 *                       example: "admin"
 *       400:
 *         description: Invalid input or missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               missing_fields:
 *                 summary: Missing required fields
 *                 value:
 *                   success: false
 *                   message: "All fields are required"
 *               invalid_role:
 *                 summary: Invalid role provided
 *                 value:
 *                   success: false
 *                   message: "Invalid role"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */

/**
 * @swagger
 * /api/superadmin/users/update:
 *   put:
 *     summary: Update user details
 *     description: Update user name and role. Only accessible by superadmin users.
 *     tags: [SuperAdmin]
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
 *               - userId
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 5
 *                 description: ID of the user to update
 *               name:
 *                 type: string
 *                 example: "John Smith"
 *                 description: Updated full name
 *               role:
 *                 type: string
 *                 enum: [user, admin]
 *                 example: "user"
 *                 description: Updated user role
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "User updated successfully"
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */

/**
 * @swagger
 * /api/superadmin/users/delete:
 *   delete:
 *     summary: Delete a user account
 *     description: Permanently delete a user account. Only accessible by superadmin users.
 *     tags: [SuperAdmin]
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
 *               - userId
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 5
 *                 description: ID of the user to delete
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "User ID 5 deleted successfully"
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */


/**
 * @swagger
 * /api/superadmin/users/reset-password:
 *   post:
 *     summary: Reset user password
 *     description: Reset a user's password with old password verification. Only accessible by superadmin users.
 *     tags: [SuperAdmin]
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
 *               - userId
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 5
 *                 description: ID of the user whose password to reset
 *               oldPassword:
 *                 type: string
 *                 format: password
 *                 example: "oldPassword123"
 *                 description: Current password for verification
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 example: "newSecurePassword456"
 *                 description: New password to set
 *     responses:
 *       200:
 *         description: Password reset successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Password reset successfully for user ID 5"
 *       400:
 *         description: Invalid input or incorrect old password
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               missing_fields:
 *                 summary: Missing required fields
 *                 value:
 *                   success: false
 *                   message: "userId, oldPassword and newPassword are required"
 *               user_not_found:
 *                 summary: User not found
 *                 value:
 *                   success: false
 *                   message: "User not found"
 *               incorrect_password:
 *                 summary: Old password is incorrect
 *                 value:
 *                   success: false
 *                   message: "Old password is incorrect"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */


/**
 * @swagger
 * /api/superadmin/users/list:
 *   get:
 *     summary: List all users (excluding superadmins)
 *     description: |
 *       Get paginated list of all users except superadmin accounts.
 *       Includes user details and activity information.
 *     tags: [SuperAdmin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *           default: 10
 *         description: Number of users per page
 *     responses:
 *       200:
 *         description: Users list retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Users fetched successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: integer
 *                             example: 5
 *                           name:
 *                             type: string
 *                             example: "John Doe"
 *                           email:
 *                             type: string
 *                             example: "john.doe@example.com"
 *                           role:
 *                             type: string
 *                             example: "admin"
 *                           last_login_at:
 *                             type: string
 *                             format: date-time
 *                             example: "2024-01-15T10:30:00Z"
 *                           is_active:
 *                             type: boolean
 *                             example: true
 *                           created_at:
 *                             type: string
 *                             format: date-time
 *                             example: "2024-01-10T08:00:00Z"
 *                           updated_at:
 *                             type: string
 *                             format: date-time
 *                             example: "2024-01-15T09:00:00Z"
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     totalPages:
 *                       type: integer
 *                       example: 5
 *                     total:
 *                       type: integer
 *                       example: 45
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */


/**
 * @swagger
 * /api/superadmin/users/logs:
 *   get:
 *     summary: Get user activity logs
 *     description: Retrieve activity logs for a specific user. Only accessible by superadmin users.
 *     tags: [SuperAdmin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user to fetch logs for
 *     responses:
 *       200:
 *         description: User logs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "User logs fetched successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       action:
 *                         type: string
 *                         example: "login"
 *                       metadata:
 *                         type: string
 *                         example: "{\"ip\": \"192.168.1.1\"}"
 *                       created_at:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-01-15T10:30:00Z"
 *       400:
 *         description: Missing userId parameter
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */


/**
 * @swagger
 * /api/superadmin/systemlogs:
 *   get:
 *     summary: Get system logs (combined activity and user logs)
 *     description: |
 *       Retrieve comprehensive system logs combining activity logs and user action logs.
 *       Includes pagination and sorting by creation date.
 *     tags: [SuperAdmin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *     responses:
 *       200:
 *         description: System logs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "System logs fetched successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: integer
 *                             example: 1
 *                           user_id:
 *                             type: integer
 *                             example: 5
 *                           username:
 *                             type: string
 *                             example: "John Doe"
 *                           usertype:
 *                             type: string
 *                             example: "admin"
 *                           description:
 *                             type: string
 *                             example: "Export started for companies"
 *                           action:
 *                             type: string
 *                             example: "started"
 *                           file_path:
 *                             type: string
 *                             nullable: true
 *                             example: "/exports/companies_123.csv"
 *                           log_source:
 *                             type: string
 *                             enum: [activity, user]
 *                             example: "activity"
 *                           created_at:
 *                             type: string
 *                             format: date-time
 *                             example: "2024-01-15T10:30:00Z"
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     totalPages:
 *                       type: integer
 *                       example: 10
 *                     total:
 *                       type: integer
 *                       example: 500
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */


/**
 * @swagger
 * /api/superadmin/systemlogs/download:
 *   get:
 *     summary: Download log file
 *     description: Download a file associated with an activity log entry.
 *     tags: [SuperAdmin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Activity log ID containing the file to download
 *     responses:
 *       200:
 *         description: File download
 *         content:
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *         headers:
 *           Content-Disposition:
 *             schema:
 *               type: string
 *             example: "attachment; filename=\"export_file.csv\""
 *           Content-Type:
 *             schema:
 *               type: string
 *             example: "text/csv"
 *       400:
 *         description: Missing ID or no file path
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Log entry or file not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */

/**
 * @swagger
 * /api/superadmin/systemlogs/exportlogs:
 *   post:
 *     summary: Export system logs to CSV
 *     description: |
 *       Export system logs to CSV format with filtering options.
 *       Can filter by date range, user types, and activity types.
 *       Returns CSV file download.
 *     tags: [SuperAdmin]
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
 *               - from
 *               - to
 *             properties:
 *               file_name:
 *                 type: string
 *                 example: "system_logs_export"
 *                 description: Custom filename for the export (optional, auto-generated if not provided)
 *               from:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-01"
 *                 description: Start date for log filtering (YYYY-MM-DD)
 *               to:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-15"
 *                 description: End date for log filtering (YYYY-MM-DD)
 *               types:
 *                 oneOf:
 *                   - type: string
 *                     example: "user,admin"
 *                   - type: array
 *                     items:
 *                       type: string
 *                     example: ["user", "admin"]
 *                 description: Filter by user types (comma-separated or array)
 *               activityType:
 *                 type: string
 *                 enum: [all, login, upload, exported]
 *                 default: all
 *                 description: Filter by specific activity type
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
 *             example: "attachment; filename=\"system_logs_export_123456.csv\""
 *       400:
 *         description: Invalid input or missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: No logs found for the given filters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */