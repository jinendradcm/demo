const { z } = require('zod');

const contactSchema = z.object({
    website: z.string().url().nullable().optional(),
    email_address: z.string().email().nullable().optional(),
    domain: z.string().nullable().optional(),
    full_name: z.string().nullable().optional(),
    first_name: z.string().nullable().optional(),
    last_name: z.string().nullable().optional(),
    job_title: z.string().nullable().optional(),
    direct_dial: z.string().nullable().optional(),
    linkedin_url: z.string().url().nullable().optional(),
    city: z.string().nullable().optional(),
    country: z.string().nullable().optional(),
    state: z.string().nullable().optional(),
    zip_code: z.string().nullable().optional(),
    linkedin_connections: z.number().nullable().optional(),
    gender: z.string().nullable().optional(),
    experience: z.string().nullable().optional(),
    years_in_current_role: z.number().nullable().optional(),
    company_id: z.number().nullable().optional(),
    company_name: z.string().nullable().optional(),
    row_hash: z.string().length(40)
});

const companySchema = z.object({
    website: z.string().url(),
    company_name: z.string().nullable().optional(),
    sub_industry: z.string().nullable().optional(),
    industry: z.string().nullable().optional(),
    founded_year: z.number().nullable().optional(),
    company_city: z.string().nullable().optional(),
    company_state: z.string().nullable().optional(),
    company_country: z.string().nullable().optional(),
    company_linkedin_url: z.string().url().nullable().optional(),
    twitter_url: z.string().url().nullable().optional(),
    facebook_url: z.string().url().nullable().optional(),
    locations_details: z.string().nullable().optional(),
    sic_codes: z.string().nullable().optional(),
    naics: z.string().nullable().optional(),
    hq: z.string().nullable().optional(),
    associated_websites: z.string().nullable().optional(),
    associated_names: z.string().nullable().optional(),
    technology_spent: z.string().nullable().optional(),
    web_technology_spent: z.string().nullable().optional(),
    tech_stack: z.string().nullable().optional(),
    ownership_type: z.string().nullable().optional(),
    product_based: z.string().nullable().optional(),
    industry_served: z.string().nullable().optional(),
    specialization: z.string().nullable().optional(),
    linkedin_employees: z.string().nullable().optional(),
    actual_employee_size: z.string().nullable().optional(),
    row_hash: z.string().length(40)
});

module.exports = {
    contactSchema,
    companySchema
};
