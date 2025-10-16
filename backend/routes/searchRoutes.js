    const express = require("express");
    const router = express.Router();
    const csrf = require("csurf");
    const csrfProtection = csrf({ cookie: true });

    const { searchPeople, searchCompanies,expandColumns } = require("../controllers/searchcontroller");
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
    router.get("/people", requireAuth,csrfProtection,searchPeople);

    // ------------------- COMPANY SEARCH ------------------- //
    /**
     * @route GET /api/search/companies
     * @desc Search companies with advanced filters (Apollo-style)
     * @query
     *   q, company_name, industry, sub_industry, founded_year_min, founded_year_max,
     *   employee_size_min, employee_size_max, ownership_type, product_based,
     *   company_country, company_state, company_city, etc.
     */
    // Authenticated + CSRF
    router.get("/companies", requireAuth,csrfProtection, searchCompanies);

    router.get('/expand', requireAuth,csrfProtection,expandColumns);

    module.exports = router;
