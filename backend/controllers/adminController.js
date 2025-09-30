const pool = require("../config/dbPool");
const { bulkIndexContacts, bulkIndexCompanies } = require("../services/esSync");
const csv = require("fast-csv");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const pLimit = require("p-limit");
const redisClient = require("../config/redis"); // Redis client

const BATCH_SIZE = 5000;        // MySQL batch size
const ES_CHUNK_SIZE = 5000;     // Elasticsearch chunk size
const ES_CONCURRENCY = 5;       // concurrent ES requests

function computeRowHash(obj) {
  const values = Object.values(obj).map(v => v || "");
  return crypto.createHash("sha1").update(values.join("|")).digest("hex");
}

async function processBatch(tableName, batch, bulkIndexFn, redisKey) {
  if (!batch.length) return 0;

  const cols = Object.keys(batch[0]);
  const placeholders = "(" + cols.map(() => "?").join(",") + ")";
  const values = batch.flatMap(obj => Object.values(obj));

  const [result] = await pool.query(
    `INSERT IGNORE INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
    values
  );

  const insertedCount = result.affectedRows;

  if (insertedCount > 0) {
    const [insertedRows] = await pool.query(
      `SELECT * FROM ${tableName} ORDER BY id DESC LIMIT ?`,
      [insertedCount]
    );

    // Fully concurrent ES indexing
    const limit = pLimit(ES_CONCURRENCY);
    const tasks = [];
    for (let i = 0; i < insertedRows.length; i += ES_CHUNK_SIZE) {
      const chunk = insertedRows.slice(i, i + ES_CHUNK_SIZE);
      tasks.push(limit(() => bulkIndexFn(chunk)));
    }
    await Promise.all(tasks);
  }

  // Update Redis progress
  if (redisKey) {
    await redisClient.incrby(redisKey, insertedCount);
  }

  return insertedCount;
}

async function uploadCSV(req, res, tableName, parseRowFn, bulkIndexFn) {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "CSV file is required" });

    const filePath = path.resolve(req.file.path);
    let batch = [];
    let totalInserted = 0;
    let rowCount = 0;

    // Redis key for progress tracking
    const redisKey = `upload_progress:${req.user.id}:${tableName}`;
    await redisClient.set(redisKey, 0);

    const stream = fs.createReadStream(filePath).pipe(csv.parse({ headers: true, ignoreEmpty: true }));

    for await (const row of stream) {
      rowCount++;
      const obj = parseRowFn(row);
      //obj.row_hash = computeRowHash(obj);
      batch.push(obj);

      if (batch.length >= BATCH_SIZE) {
        totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
        console.log(`[${tableName}] Processed ${rowCount} rows, inserted ${totalInserted}`);
        batch = [];
      }
    }

    // Process remaining batch
    if (batch.length > 0) {
      totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
      console.log(`[${tableName}] Final batch processed, total inserted: ${totalInserted}`);
    }

    // Delete CSV file
    fs.unlink(filePath, (err) => {
      if (err) console.error("Failed to delete CSV:", err);
    });

    res.json({
      success: true,
      message: `${totalInserted} new ${tableName} uploaded (duplicates skipped)`
    });
  } catch (err) {
    console.error(`Upload ${tableName} Error:`, err);
    res.status(500).json({ success: false, message: err.message });
  }
}

// ------------------- CONTACT UPLOAD ------------------- //
const uploadContacts = (req, res) => {
  uploadCSV(req, res, "contacts", row => ({
    website: row.Website || null,
    email_address: row["E-mail Address"] || null,
    domain: row.Domain || null,
    email_status: row["Email Status"] || null,
    last_verified: row["Last Verified"] || null,
    full_name: row["Full Name"] || null,
    first_name: row["First Name"] || null,
    middle_name: row["Middle Name"] || null,
    last_name: row["Last Name"] || null,
    job_title: row["Job Title"] || null,
    direct_dial: row["Direct dial"] || null,
    linkedin_url: row["Linkedin URL"] || null,
    city: row.City || null,
    country: row.Country || null,
    state: row.State || null,
    zip_code: row["Zip Code"] || null,
    linkedin_connections: row["No of Linkedin Connections"] || null,
    gender: row.Gender || null,
    experience: row.Experience || null,
    updated_date: row["Updated Date"] || null,
    years_in_current_role: row["Years in Current role"] || null,
    previous_role_1: row["Previous Role - 1"] || null,
    previous_company_1: row["Previous Company - 1"] || null,
    previous_role_2: row["Previous Role - 2"] || null,
    previous_company_2: row["Previous Company - 2"] || null,
    previous_role_3: row["Previous Role - 3"] || null,
    previous_company_3: row["Previous Company - 3"] || null,
    previous_role_4: row["Previous Role - 4"] || null,
    previous_company_4: row["Previous Company - 4"] || null,
    previous_role_5: row["Previous Role - 5"] || null,
    previous_company_5: row["Previous Company - 5"] || null,
    company_id: row["Company ID"] || null
  }), bulkIndexContacts);
};

// ------------------- COMPANY UPLOAD ------------------- //
const uploadCompanies = (req, res) => {
  uploadCSV(req, res, "companies", row => ({
    website: row.Website || null,
    company_name: row["Company Name"] || null,
    sub_industry: row["Sub Industry"] || null,
    industry: row.Industry || null,
    founded_year: row["Founded Year"] || null,
    company_city: row["Company City"] || null,
    company_state: row["Company State"] || null,
    company_postal_code: row["Company Postal Code"] || null,
    company_country: row["Company Country"] || null,
    company_linkedin_url: row["Company Linkedin Url"] || null,
    twitter_url: row["Twitter Url"] || null,
    facebook_url: row["Facebook Url"] || null,
    locations_details: row["Number of locations with details"] || null,
    sic_codes: row["SIC Codes"] || null,
    naics: row.NAICS || null,
    hq: row.HQ || null,
    associated_websites: row["Associated Websites"] || null,
    associated_names: row["Associated names"] || null,
    technology_spent: row["Technology spent"] || null,
    web_technology_spent: row["Web technology spent"] || null,
    tech_stack: row["Tech stack"] || null,
    ownership_type: row["Public/Private/Gov"] || null,
    last_updated: row["Last Updated"] || null,
    product_based: row["Product based"] || null,
    industry_served: row["Industry Served"] || null,
    specialization: row.Specialization || null,
    linkedin_employees: row["No of Employees on Linkedin"] || null,
    actual_employee_size: row["Actual Employee Size (On Linkedin)"] || null
  }), bulkIndexCompanies);
};

// ------------------- UPLOAD PROGRESS API ------------------- //
const getUploadProgress = async (req, res) => {
  try {
    const { table } = req.params;
    const redisKey = `upload_progress:${req.user.id}:${table}`;
    const progress = await redisClient.get(redisKey) || 0;
    res.json({ success: true, inserted: parseInt(progress, 10) });
  } catch (err) {
    console.error("Upload progress error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getUploadProgress,
  uploadCompanies,
  uploadContacts
};