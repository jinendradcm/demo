    const express = require("express");
    const router = express.Router();
    const csrf = require("csurf");
    const csrfProtection = csrf({ cookie: true });
    const { searchPeople, searchCompanies, expandColumns,getPeopleSearchSuggestions,getCompanySuggestions,uploadFileMiddleware:uploadPeopleFile, searchByUploadPeople,uploadFileMiddleware:uploadCompaniesFile, searchByUploadCompanies,
        getExportRequests,exportPeopleOptions,exportCompanyOptions
     } = require("../controllers/searchcontroller");
    const { requireAuth } = require("../middlewares/authMiddleware");

    // ------------------- PEOPLE SEARCH ------------------- //
    /**
     * @route GET /api/search/people
     * @desc Search people with advanced filters (Apollo-style)
     * @query
     *   q, full_name, job_title, country, industry, years_in_current_role_min, years_in_current_role_max,
     *   linkedin_connections_min, linkedin_connections_max, company_id, company_industry,
     *   employee_size_min, ownership_type, etc.
     */
    // Authenticated + CSRF
    router.get("/people", requireAuth, csrfProtection, searchPeople);
    
router.get("/people/suggestions",requireAuth, csrfProtection,getPeopleSearchSuggestions);

    // ------------------- COMPANY SEARCH ------------------- //
    /**
     * @route GET /api/search/companies
     * @desc Search companies with advanced filters (Apollo-style)
     * @query
     *   q, company_name, industry, sub_industry, founded_year_min, founded_year_max,
     *   employee_size_min, employee_size_max, ownership_type, product_based,
     *   company_country, company_state, company_city, etc.
     */
     
    router.get("/companies", requireAuth, csrfProtection, searchCompanies);
    router.get("/company/suggestions", getCompanySuggestions);

    router.post("/upload/companies", requireAuth, csrfProtection, uploadCompaniesFile, searchByUploadCompanies);
    router.post("/upload/uppeople",requireAuth,csrfProtection,uploadPeopleFile,searchByUploadPeople);
    
    router.get('/expand', requireAuth, csrfProtection, expandColumns);

    router.get("/requests", requireAuth, getExportRequests);
    router.get("/options/people", requireAuth, exportPeopleOptions);
    router.get("/options/company", requireAuth, exportCompanyOptions);

    module.exports = router;


    /**
     * @swagger
     * tags:
     *   - name: Search
     *     description: Advanced Apollo-style search and filtering for people and companies
     */

    // ------------------- PEOPLE SEARCH ------------------- //

    /**
     * @swagger
     * /api/user/people:
     *   get:
     *     summary: Search people/contacts with advanced filters
     *     description: |
     *       Apollo-style advanced search for people/contacts with comprehensive filtering, multi-value support, 
     *       and dual pagination (offset + cursor-based).
     *       
     *       **Key Features:**
     *       - Global search across name, job title, experience, and company information
     *       - Multi-value filters (comma-separated values for country, state, city, etc.)
     *       - Range filters for numeric fields
     *       - Boolean filters for LinkedIn URL presence
     *       - Full-text search when available
     *       - Both offset and cursor-based pagination
     *       - Redis caching for performance
     *       - Comprehensive field selection with company join data
     *       
     *       **Authentication & Security:**
     *       - Requires JWT bearer token
     *       - Requires CSRF token for state protection
     *     tags: [Search]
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
     *       
     *       # Pagination & Sorting
     *       - in: query
     *         name: limit
     *         schema:
     *           type: integer
     *           minimum: 1
     *           maximum: 100
     *           default: 25
     *         description: Number of records per page (1-100)
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           minimum: 1
     *           default: 1
     *         description: Page number for offset pagination (use either page or cursor)
     *       - in: query
     *         name: cursor
     *         schema:
     *           type: integer
     *         description: Cursor ID for cursor-based pagination (more efficient for large datasets)
     *       - in: query
     *         name: sortBy
     *         schema:
     *           type: string
     *           enum: [name, linkedin_connections, updatedAt, country, job_title, id]
     *           default: name
     *         description: Field to sort results by
     *       - in: query
     *         name: sortOrder
     *         schema:
     *           type: string
     *           enum: [ASC, DESC]
     *           default: DESC
     *         description: Sort order direction
     *       
     *       # Global Search
     *       - in: query
     *         name: q
     *         schema:
     *           type: string
     *         description: |
     *           Global search term - searches across:
     *           full_name, job_title, experience, previous roles, previous companies, and company_name
     *       
     *       # People Basic Filters
     *       - in: query
     *         name: full_name
     *         schema:
     *           type: string
     *         description: Filter by full name (partial match, case-insensitive)
     *       - in: query
     *         name: job_title
     *         schema:
     *           type: string
     *         description: Filter by job title (partial match, case-insensitive)
     *       - in: query
     *         name: experience
     *         schema:
     *           type: string
     *         description: Filter by experience description (partial match)
     *       
     *       # LinkedIn & Professional Info
     *       - in: query
     *         name: linkedin_url
     *         schema:
     *           oneOf:
     *             - type: boolean
     *             - type: string
     *         description: |
     *           Filter by LinkedIn URL:
     *           - `true` - has LinkedIn URL
     *           - `false` - no LinkedIn URL  
     *           - string - URL contains this text (partial match)
     *       - in: query
     *         name: linkedin_connections_min
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Minimum LinkedIn connections count
     *       - in: query
     *         name: linkedin_connections_max
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Maximum LinkedIn connections count
     *       - in: query
     *         name: years_in_current_role_min
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Minimum years in current role
     *       - in: query
     *         name: years_in_current_role_max
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Maximum years in current role
     *       
     *       # Employment History
     *       - in: query
     *         name: previous_company
     *         schema:
     *           type: string
     *         description: Search in previous companies (searches across all previous_company fields)
     *       - in: query
     *         name: previous_role
     *         schema:
     *           type: string
     *         description: Search in previous roles (searches across all previous_role fields)
     *       
     *       # Location Filters (multi-value supported)
     *       - in: query
     *         name: country
     *         schema:
     *           type: string
     *         description: Filter by country (comma-separated values supported, e.g., "USA,Canada,UK")
     *       - in: query
     *         name: state
     *         schema:
     *           type: string
     *         description: Filter by state (comma-separated values supported)
     *       - in: query
     *         name: city
     *         schema:
     *           type: string
     *         description: Filter by city (comma-separated values supported, partial match)
     *       - in: query
     *         name: zip_code
     *         schema:
     *           type: string
     *         description: Filter by zip code (comma-separated values supported)
     *       
     *       # Company Association Filters
     *       - in: query
     *         name: company_id
     *         schema:
     *           type: string
     *         description: Filter by company ID (comma-separated values supported)
     *       - in: query
     *         name: company_industry
     *         schema:
     *           type: string
     *         description: Filter by company industry (comma-separated values supported)
     *       - in: query
     *         name: company_country
     *         schema:
     *           type: string
     *         description: Filter by company country (comma-separated values supported)
     *       - in: query
     *         name: employee_size_min
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Minimum company employee size
     *       - in: query
     *         name: ownership_type
     *         schema:
     *           type: string
     *         description: Filter by company ownership type (comma-separated values supported)
     *     responses:
     *       200:
     *         description: People search results with comprehensive metadata
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/PeopleSearchResponse'
     *             examples:
     *               offset_pagination:
     *                 summary: Offset pagination response
     *                 value:
     *                   success: true
     *                   cached: false
     *                   data:
     *                     - id: 1
     *                       full_name: "John Smith"
     *                       first_name: "John"
     *                       last_name: "Smith"
     *                       email_address: "john.smith@example.com"
     *                       job_title: "Senior Software Engineer"
     *                       linkedin_url: "https://linkedin.com/in/johnsmith"
     *                       linkedin_connections: 500
     *                       years_in_current_role: 3
     *                       city: "San Francisco"
     *                       state: "California"
     *                       country: "United States"
     *                       zip_code: "94105"
     *                       email_status: "Verified"
     *                       updatedAt: "2024-01-15T10:30:00Z"
     *                       company_id: 123
     *                       company_name: "Tech Corp Inc"
     *                       company_industry: "Information Technology"
     *                       company_country: "United States"
     *                       actual_employee_size: 1000
     *                   page: 1
     *                   limit: 25
     *                   total: 1000
     *                   totalPages: 40
     *               cursor_pagination:
     *                 summary: Cursor pagination response
     *                 value:
     *                   success: true
     *                   cached: false
     *                   data: [...]
     *                   page: null
     *                   limit: 25
     *                   total: null
     *                   totalPages: null
     *                   hasMore: true
     *                   nextCursor: 12345
     *       400:
     *         description: Invalid query parameters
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


    // ------------------- COMPANY SEARCH ------------------- //

    /**
     * @swagger
     * /api/user/companies:
     *   get:
     *     summary: Search companies with advanced filters
     *     description: |
     *       Comprehensive company search with Apollo-style filtering capabilities including
     *       multi-value support, range filters, and full-text search.
     *       
     *       **Search Capabilities:**
     *       - Global search across company name, industry, specialization, and associated data
     *       - Multi-industry filtering with comma-separated values
     *       - Geographic filtering at country, state, and city levels
     *       - Employee size and financial metrics filtering
     *       - Company type and classification filters
     *       - Social media and associated entity filtering
     *       
     *       **Data Includes:**
     *       - Company基本信息 (name, website, industry)
     *       - Size metrics (employee counts, LinkedIn employees)
     *       - Geographic data (city, state, country, postal code)
     *       - Classification (ownership type, product-based, SIC/NAICS codes)
     *       - Temporal data (founded year, last updated)
     *     tags: [Search]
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
     *       
     *       # Pagination & Sorting
     *       - in: query
     *         name: limit
     *         schema:
     *           type: integer
     *           minimum: 1
     *           maximum: 100
     *           default: 25
     *         description: Number of records per page (1-100)
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           minimum: 1
     *           default: 1
     *         description: Page number for offset pagination
     *       - in: query
     *         name: cursor
     *         schema:
     *           type: integer
     *         description: Cursor ID for cursor-based pagination
     *       - in: query
     *         name: sortBy
     *         schema:
     *           type: string
     *           enum: [company_name, linkedin_employees, employee_size, founded_year, company_country, updatedAt, id]
     *           default: company_name
     *         description: Field to sort results by
     *       - in: query
     *         name: sortOrder
     *         schema:
     *           type: string
     *           enum: [ASC, DESC]
     *           default: DESC
     *         description: Sort order direction
     *       
     *       # Global Search
     *       - in: query
     *         name: q
     *         schema:
     *           type: string
     *         description: |
     *           Global search across company name, industry, sub-industry, specialization, 
     *           industry served, associated names, and locations details
     *       
     *       # Company Basic Info
     *       - in: query
     *         name: company_name
     *         schema:
     *           type: string
     *         description: Filter by company name (partial match, supports comma-separated values)
     *       - in: query
     *         name: website
     *         schema:
     *           type: string
     *         description: Filter by website (partial match, supports comma-separated values)
     *       - in: query
     *         name: hq
     *         schema:
     *           type: string
     *         description: Filter by headquarters location (partial match)
     *       
     *       # Industry & Classification
     *       - in: query
     *         name: industry
     *         schema:
     *           type: string
     *         description: Filter by industry (partial match, supports comma-separated values)
     *       - in: query
     *         name: sub_industry
     *         schema:
     *           type: string
     *         description: Filter by sub-industry (partial match, supports comma-separated values)
     *       - in: query
     *         name: industry_served
     *         schema:
     *           type: string
     *         description: Filter by industry served (comma-separated values)
     *       - in: query
     *         name: specialization
     *         schema:
     *           type: string
     *         description: Filter by specialization (comma-separated values)
     *       - in: query
     *         name: sic_codes
     *         schema:
     *           type: string
     *         description: Filter by SIC codes (comma-separated values)
     *       - in: query
     *         name: naics
     *         schema:
     *           type: string
     *         description: Filter by NAICS codes (comma-separated values)
     *       
     *       # Size & Scale
     *       - in: query
     *         name: linkedin_employees_min
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Minimum LinkedIn employee count
     *       - in: query
     *         name: linkedin_employees_max
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Maximum LinkedIn employee count
     *       - in: query
     *         name: employee_size_min
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Minimum actual employee size
     *       - in: query
     *         name: employee_size_max
     *         schema:
     *           type: integer
     *           minimum: 0
     *         description: Maximum actual employee size
     *       
     *       # Company Type
     *       - in: query
     *         name: ownership_type
     *         schema:
     *           type: string
     *         description: Filter by ownership type (comma-separated values)
     *       - in: query
     *         name: product_based
     *         schema:
     *           type: string
     *         description: Filter by product-based classification (partial match)
     *       - in: query
     *         name: founded_year_min
     *         schema:
     *           type: integer
     *           minimum: 1800
     *           maximum: 2030
     *         description: Minimum founded year
     *       - in: query
     *         name: founded_year_max
     *         schema:
     *           type: integer
     *           minimum: 1800
     *           maximum: 2030
     *         description: Maximum founded year
     *       
     *       # Geography (multi-value supported)
     *       - in: query
     *         name: company_country
     *         schema:
     *           type: string
     *         description: Filter by company country (comma-separated values, partial match)
     *       - in: query
     *         name: company_state
     *         schema:
     *           type: string
     *         description: Filter by company state (comma-separated values, partial match)
     *       - in: query
     *         name: company_city
     *         schema:
     *           type: string
     *         description: Filter by company city (comma-separated values, partial match)
     *       - in: query
     *         name: company_postal_code
     *         schema:
     *           type: string
     *         description: Filter by company postal code (comma-separated values, partial match)
     *       - in: query
     *         name: locations_details
     *         schema:
     *           type: string
     *         description: Filter by locations details (partial match)
     *       
     *       # Social & Associated
     *       - in: query
     *         name: company_linkedin_url
     *         schema:
     *           oneOf:
     *             - type: boolean
     *             - type: string
     *         description: |
     *           Filter by company LinkedIn URL:
     *           - `true` - has LinkedIn URL
     *           - `false` - no LinkedIn URL  
     *           - string - URL contains this text
     *       - in: query
     *         name: associated_names
     *         schema:
     *           type: string
     *         description: Filter by associated names (partial match)
     *       - in: query
     *         name: associated_websites
     *         schema:
     *           type: string
     *         description: Filter by associated websites (partial match)
     *     responses:
     *       200:
     *         description: Company search results with comprehensive metadata
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/CompanySearchResponse'
     *       400:
     *         description: Invalid query parameters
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


    // ------------------- EXPAND COLUMNS ------------------- //

    /**
     * @swagger
     * /api/user/expand:
     *   get:
     *     summary: Expand additional columns for specific records
     *     description: |
     *       Lazy-load additional detailed columns for specific people or company records.
     *       Useful for fetching detailed information that's not included in initial search results
     *       to optimize performance.
     *       
     *       **Performance Benefits:**
     *       - Reduces initial payload size
     *       - Loads detailed data on-demand
     *       - Supports batch expansion for multiple records
     *       
     *       **Available Columns for People:**
     *       - Contact details: `direct_dial`, `gender`, `linkedin_url`
     *       - Professional history: `experience`
     *       - Employment timeline: `previous_role_1` through `previous_role_5`, `previous_company_1` through `previous_company_5`
     *       
     *       **Available Columns for Companies:**
     *       - Location details: `locations_details`
     *       - Associated entities: `associated_websites`, `associated_names`
     *       - Social media: `twitter_url`, `facebook_url`
     *       - Technical stack: `tech_stack`
     *     tags: [Search]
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
     *       
     *       - in: query
     *         name: type
     *         required: true
     *         schema:
     *           type: string
     *           enum: [people, companies]
     *         description: Type of records to expand
     *       - in: query
     *         name: ids
     *         required: true
     *         schema:
     *           oneOf:
     *             - type: string
     *               example: "1,2,3,4,5"
     *               description: Comma-separated list of record IDs
     *             - type: array
     *               items: 
     *                 type: integer
     *               example: [1, 2, 3, 4, 5]
     *               description: Array of record IDs
     *         description: Record IDs to expand (maximum 50 IDs recommended for performance)
     *       - in: query
     *         name: columns
     *         required: true
     *         schema:
     *           oneOf:
     *             - type: string
     *               example: "direct_dial,linkedin_url,experience"
     *               description: Comma-separated list of column names
     *             - type: array
     *               items: 
     *                 type: string
     *               example: ["direct_dial", "linkedin_url", "experience"]
     *               description: Array of column names
     *         description: |
     *           Columns to expand. For people: direct_dial, gender, linkedin_url, experience, 
     *           previous_role_1..5, previous_company_1..5. For companies: locations_details, 
     *           associated_websites, associated_names, twitter_url, facebook_url, tech_stack
     *     responses:
     *       200:
     *         description: Expanded column data mapped by record ID
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ExpandColumnsResponse'
     *             examples:
     *               people_expansion:
     *                 summary: People columns expansion
     *                 value:
     *                   success: true
     *                   data:
     *                     "1":
     *                       direct_dial: "+1-555-0101"
     *                       linkedin_url: "https://linkedin.com/in/johnsmith"
     *                       experience: "10+ years in software development"
     *                       previous_role_1: "Senior Developer"
     *                       previous_company_1: "Previous Tech Inc"
     *                     "2":
     *                       direct_dial: "+1-555-0102"
     *                       linkedin_url: "https://linkedin.com/in/janedoe"
     *                       experience: "8 years in product management"
     *                       previous_role_1: "Product Manager"
     *                       previous_company_1: "Another Corp"
     *               companies_expansion:
     *                 summary: Company columns expansion
     *                 value:
     *                   success: true
     *                   data:
     *                     "123":
     *                       locations_details: "Headquarters in SF, offices in NY and London"
     *                       associated_websites: "blog.techcorp.com, careers.techcorp.com"
     *                       tech_stack: "React, Node.js, AWS, PostgreSQL"
     *                     "124":
     *                       locations_details: "Global presence in 15 countries"
     *                       twitter_url: "https://twitter.com/anothercorp"
     *                       facebook_url: "https://facebook.com/anothercorp"
     *       400:
     *         description: Invalid parameters
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     *             examples:
     *               invalid_type:
     *                 summary: Invalid type parameter
     *                 value:
     *                   success: false
     *                   message: "Invalid type"
     *               no_ids:
     *                 summary: No IDs provided
     *                 value:
     *                   success: false
     *                   message: "No IDs provided"
     *               no_valid_columns:
     *                 summary: No valid columns selected
     *                 value:
     *                   success: false
     *                   message: "No valid columns selected"
     *       401:
     *         $ref: '#/components/responses/Unauthorized'
     *       403:
     *         $ref: '#/components/responses/Forbidden'
     *       500:
     *         $ref: '#/components/responses/ServerError'
     */