// routes/exportRoutes.js
const express = require("express");
const router = express.Router();
const { createExport, listExports, getExportProgress, downloadExport,} = require("../controllers/exportController");
const { requireAuth } = require('../middlewares/authMiddleware');
const csrf = require("csurf");
const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  },
});

// Create a new export job
router.post("/create", csrfProtection, requireAuth, createExport);

// List all exports for a user
router.get("/list", requireAuth, csrfProtection, listExports);

// Get export progress
router.get("/progress/:id", requireAuth, csrfProtection, getExportProgress);

// Download completed export
router.get("/download/:id", requireAuth, csrfProtection, downloadExport);

module.exports = router;


/**
 * @swagger
 * tags:
 *   - name: Export
 *     description: Data export functionality for search results
 */

/**
 * @swagger
 * /api/exports/people:
 *   post:
 *     summary: Export people search results
 *     description: |
 *       Export people/contacts search results to various formats with comprehensive filtering.
 *       Supports the same advanced filters as the search endpoint but returns data in export formats.
 *       
 *       **Supported Formats:**
 *       - CSV (Comma Separated Values) - Default format
 *       - JSON (JavaScript Object Notation) - For programmatic use
 *       - XLSX (Excel Spreadsheet) - For Excel users
 *       
 *       **Export Features:**
 *       - Same advanced filtering as search endpoints
 *       - Large dataset handling with background processing
 *       - Custom column selection
 *       - Progress tracking for large exports
 *       - Download links with expiration
 *       
 *       **Authentication & Security:**
 *       - Requires JWT bearer token
 *       - Requires CSRF token for state protection
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /auth/csrf-token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - format
 *             properties:
 *               format:
 *                 type: string
 *                 enum: [csv, json, xlsx]
 *                 default: csv
 *                 description: Export file format
 *               filename:
 *                 type: string
 *                 example: "people_export_2024"
 *                 description: Custom filename (without extension)
 *               columns:
 *                 type: array
 *                 items:
 *                   type: string
 *                   enum: [id, full_name, first_name, last_name, email_address, job_title, linkedin_url, linkedin_connections, years_in_current_role, city, state, country, zip_code, email_status, company_name, company_industry, company_country, actual_employee_size, direct_dial, gender, experience, previous_role_1, previous_company_1, previous_role_2, previous_company_2, previous_role_3, previous_company_3, previous_role_4, previous_company_4, previous_role_5, previous_company_5]
 *                 example: ["full_name", "email_address", "job_title", "company_name", "country"]
 *                 description: Specific columns to include in export (all columns included if empty)
 *               filters:
 *                 type: object
 *                 description: Search filters (same as GET /api/search/people)
 *                 properties:
 *                   q:
 *                     type: string
 *                     description: Global search term
 *                   full_name:
 *                     type: string
 *                     description: Filter by full name
 *                   job_title:
 *                     type: string
 *                     description: Filter by job title
 *                   country:
 *                     type: string
 *                     description: Filter by country (comma-separated values supported)
 *                   state:
 *                     type: string
 *                     description: Filter by state (comma-separated values supported)
 *                   city:
 *                     type: string
 *                     description: Filter by city (comma-separated values supported)
 *                   linkedin_connections_min:
 *                     type: integer
 *                     description: Minimum LinkedIn connections
 *                   linkedin_connections_max:
 *                     type: integer
 *                     description: Maximum LinkedIn connections
 *                   years_in_current_role_min:
 *                     type: integer
 *                     description: Minimum years in current role
 *                   years_in_current_role_max:
 *                     type: integer
 *                     description: Maximum years in current role
 *                   company_industry:
 *                     type: string
 *                     description: Filter by company industry
 *                   company_country:
 *                     type: string
 *                     description: Filter by company country
 *                   employee_size_min:
 *                     type: integer
 *                     description: Minimum company employee size
 *                   ownership_type:
 *                     type: string
 *                     description: Filter by ownership type
 *                 example:
 *                   q: "software engineer"
 *                   country: "United States,Canada"
 *                   linkedin_connections_min: 100
 *                   company_industry: "Information Technology"
 *     responses:
 *       200:
 *         description: Export file generated successfully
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
 *                   example: "Export completed successfully"
 *                 downloadUrl:
 *                   type: string
 *                   example: "/api/exports/download/people_export_2024_123456.csv"
 *                 filename:
 *                   type: string
 *                   example: "people_export_2024_123456.csv"
 *                 format:
 *                   type: string
 *                   example: "csv"
 *                 recordCount:
 *                   type: integer
 *                   example: 1250
 *                 fileSize:
 *                   type: string
 *                   example: "2.5 MB"
 *                 expiresAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T12:00:00Z"
 *             examples:
 *               csv_export:
 *                 summary: CSV export response
 *                 value:
 *                   success: true
 *                   message: "Export completed successfully"
 *                   downloadUrl: "/api/exports/download/people_export_2024_123456.csv"
 *                   filename: "people_export_2024_123456.csv"
 *                   format: "csv"
 *                   recordCount: 1250
 *                   fileSize: "2.5 MB"
 *                   expiresAt: "2024-01-15T12:00:00Z"
 *               json_export:
 *                 summary: JSON export response
 *                 value:
 *                   success: true
 *                   message: "Export completed successfully"
 *                   downloadUrl: "/api/exports/download/people_export_2024_123456.json"
 *                   filename: "people_export_2024_123456.json"
 *                   format: "json"
 *                   recordCount: 1250
 *                   fileSize: "1.8 MB"
 *                   expiresAt: "2024-01-15T12:00:00Z"
 *       202:
 *         description: Export queued for background processing (large dataset)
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
 *                   example: "Export queued for processing"
 *                 jobId:
 *                   type: string
 *                   example: "export_123456"
 *                 statusUrl:
 *                   type: string
 *                   example: "/api/exports/status/export_123456"
 *                 estimatedTime:
 *                   type: string
 *                   example: "2-3 minutes"
 *                 recordCount:
 *                   type: integer
 *                   example: 50000
 *       400:
 *         description: Invalid export parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               invalid_format:
 *                 summary: Invalid export format
 *                 value:
 *                   success: false
 *                   message: "Invalid export format. Supported formats: csv, json, xlsx"
 *               no_filters:
 *                 summary: No filters provided
 *                 value:
 *                   success: false
 *                   message: "No search filters provided"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       500:
 *         description: Export processing error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/exports/companies:
 *   post:
 *     summary: Export company search results
 *     description: |
 *       Export company search results to various formats with comprehensive filtering.
 *       Supports the same advanced filters as the company search endpoint.
 *       
 *       **Export Capabilities:**
 *       - All company search filters supported
 *       - Custom column selection for focused exports
 *       - Large dataset handling with progress tracking
 *       - Multiple format support (CSV, JSON, XLSX)
 *       - Background processing for exports over 10,000 records
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *       - csrfTokenHeader: []
 *     parameters:
 *       - in: header
 *         name: X-CSRF-Token
 *         required: true
 *         schema:
 *           type: string
 *         description: CSRF token obtained from GET /auth/csrf-token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - format
 *             properties:
 *               format:
 *                 type: string
 *                 enum: [csv, json, xlsx]
 *                 default: csv
 *                 description: Export file format
 *               filename:
 *                 type: string
 *                 example: "companies_export_2024"
 *                 description: Custom filename (without extension)
 *               columns:
 *                 type: array
 *                 items:
 *                   type: string
 *                   enum: [id, website, company_name, industry, sub_industry, industry_served, specialization, sic_codes, naics, founded_year, company_city, company_state, company_postal_code, company_country, linkedin_employees, actual_employee_size, ownership_type, product_based, last_updated, locations_details, associated_websites, associated_names, twitter_url, facebook_url, tech_stack]
 *                 example: ["company_name", "website", "industry", "company_country", "actual_employee_size"]
 *                 description: Specific columns to include in export
 *               filters:
 *                 type: object
 *                 description: Search filters (same as GET /api/search/companies)
 *                 properties:
 *                   q:
 *                     type: string
 *                     description: Global search term
 *                   company_name:
 *                     type: string
 *                     description: Filter by company name
 *                   industry:
 *                     type: string
 *                     description: Filter by industry
 *                   sub_industry:
 *                     type: string
 *                     description: Filter by sub-industry
 *                   company_country:
 *                     type: string
 *                     description: Filter by company country
 *                   company_state:
 *                     type: string
 *                     description: Filter by company state
 *                   company_city:
 *                     type: string
 *                     description: Filter by company city
 *                   employee_size_min:
 *                     type: integer
 *                     description: Minimum employee size
 *                   employee_size_max:
 *                     type: integer
 *                     description: Maximum employee size
 *                   linkedin_employees_min:
 *                     type: integer
 *                     description: Minimum LinkedIn employees
 *                   linkedin_employees_max:
 *                     type: integer
 *                     description: Maximum LinkedIn employees
 *                   founded_year_min:
 *                     type: integer
 *                     description: Minimum founded year
 *                   founded_year_max:
 *                     type: integer
 *                     description: Maximum founded year
 *                   ownership_type:
 *                     type: string
 *                     description: Filter by ownership type
 *                 example:
 *                   q: "technology"
 *                   industry: "Software Development,Information Technology"
 *                   company_country: "United States"
 *                   employee_size_min: 50
 *                   employee_size_max: 1000
 *     responses:
 *       200:
 *         description: Export file generated successfully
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
 *                   example: "Export completed successfully"
 *                 downloadUrl:
 *                   type: string
 *                   example: "/api/exports/download/companies_export_2024_123456.xlsx"
 *                 filename:
 *                   type: string
 *                   example: "companies_export_2024_123456.xlsx"
 *                 format:
 *                   type: string
 *                   example: "xlsx"
 *                 recordCount:
 *                   type: integer
 *                   example: 850
 *                 fileSize:
 *                   type: string
 *                   example: "1.2 MB"
 *                 expiresAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T12:00:00Z"
 *       202:
 *         description: Export queued for background processing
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
 *                   example: "Export queued for processing"
 *                 jobId:
 *                   type: string
 *                   example: "export_789012"
 *                 statusUrl:
 *                   type: string
 *                   example: "/api/exports/status/export_789012"
 *                 estimatedTime:
 *                   type: string
 *                   example: "1-2 minutes"
 *                 recordCount:
 *                   type: integer
 *                   example: 25000
 *       400:
 *         description: Invalid export parameters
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
 * /api/exports/status/{jobId}:
 *   get:
 *     summary: Check export job status
 *     description: |
 *       Check the status of a background export job. Useful for large exports that require
 *       processing time. Provides progress information and download URL when complete.
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: jobId
 *         required: true
 *         schema:
 *           type: string
 *         description: Export job ID received from the export endpoint
 *     responses:
 *       200:
 *         description: Export job status information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 jobId:
 *                   type: string
 *                   example: "export_123456"
 *                 status:
 *                   type: string
 *                   enum: [pending, processing, completed, failed, cancelled]
 *                   example: "processing"
 *                 progress:
 *                   type: integer
 *                   minimum: 0
 *                   maximum: 100
 *                   example: 75
 *                 message:
 *                   type: string
 *                   example: "Processing records 7500/10000"
 *                 estimatedCompletion:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T11:45:00Z"
 *                 downloadUrl:
 *                   type: string
 *                   example: "/api/exports/download/people_export_2024_123456.csv"
 *                 recordCount:
 *                   type: integer
 *                   example: 10000
 *                 fileSize:
 *                   type: string
 *                   example: "5.2 MB"
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T11:30:00Z"
 *                 completedAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T11:45:00Z"
 *             examples:
 *               processing:
 *                 summary: Job still processing
 *                 value:
 *                   jobId: "export_123456"
 *                   status: "processing"
 *                   progress: 65
 *                   message: "Processing records 6500/10000"
 *                   estimatedCompletion: "2024-01-15T11:45:00Z"
 *                   recordCount: 10000
 *                   createdAt: "2024-01-15T11:30:00Z"
 *               completed:
 *                 summary: Job completed
 *                 value:
 *                   jobId: "export_123456"
 *                   status: "completed"
 *                   progress: 100
 *                   message: "Export completed successfully"
 *                   downloadUrl: "/api/exports/download/people_export_2024_123456.csv"
 *                   recordCount: 10000
 *                   fileSize: "5.2 MB"
 *                   createdAt: "2024-01-15T11:30:00Z"
 *                   completedAt: "2024-01-15T11:45:00Z"
 *               failed:
 *                 summary: Job failed
 *                 value:
 *                   jobId: "export_123456"
 *                   status: "failed"
 *                   progress: 45
 *                   message: "Database connection timeout"
 *                   recordCount: 10000
 *                   createdAt: "2024-01-15T11:30:00Z"
 *                   failedAt: "2024-01-15T11:35:00Z"
 *       404:
 *         description: Export job not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */

/**
 * @swagger
 * /api/exports/download/{filename}:
 *   get:
 *     summary: Download exported file
 *     description: |
 *       Download a previously generated export file. Files are typically available
 *       for 24 hours after generation. Requires valid authentication.
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: filename
 *         required: true
 *         schema:
 *           type: string
 *         description: Export filename received from export endpoint
 *     responses:
 *       200:
 *         description: Export file download
 *         content:
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *         headers:
 *           Content-Disposition:
 *             schema:
 *               type: string
 *             example: "attachment; filename=\"people_export_2024_123456.csv\""
 *           Content-Type:
 *             schema:
 *               type: string
 *             example: "text/csv"
 *       404:
 *         description: Export file not found or expired
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               file_not_found:
 *                 summary: File not found
 *                 value:
 *                   success: false
 *                   message: "Export file not found"
 *               file_expired:
 *                 summary: File expired
 *                 value:
 *                   success: false
 *                   message: "Export file has expired"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */

/**
 * @swagger
 * /api/exports/history:
 *   get:
 *     summary: Get user's export history
 *     description: |
 *       Retrieve the current user's export history with details about previous exports,
 *       including status, file sizes, and download availability.
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of history records to return
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [people, companies, all]
 *           default: all
 *         description: Filter by export type
 *     responses:
 *       200:
 *         description: Export history retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "export_123456"
 *                       type:
 *                         type: string
 *                         enum: [people, companies]
 *                         example: "people"
 *                       status:
 *                         type: string
 *                         enum: [completed, failed, expired, processing]
 *                         example: "completed"
 *                       filename:
 *                         type: string
 *                         example: "people_export_2024_123456.csv"
 *                       format:
 *                         type: string
 *                         example: "csv"
 *                       recordCount:
 *                         type: integer
 *                         example: 1250
 *                       fileSize:
 *                         type: string
 *                         example: "2.5 MB"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-01-15T10:30:00Z"
 *                       expiresAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-01-16T10:30:00Z"
 *                       downloadUrl:
 *                         type: string
 *                         example: "/api/exports/download/people_export_2024_123456.csv"
 *                       filters:
 *                         type: object
 *                         description: Original search filters used
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 20
 *                     total:
 *                       type: integer
 *                       example: 45
 *                     totalPages:
 *                       type: integer
 *                       example: 3
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */