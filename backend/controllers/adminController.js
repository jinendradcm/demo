// const pool = require("../config/dbPool");
// const { bulkIndexContacts, bulkIndexCompanies } = require("../services/esSync");
// const csv = require("fast-csv");
// const fs = require("fs");
// const path = require("path");
// const crypto = require("crypto");
// const pLimit = require("p-limit");
// const redisClient = require("../config/redis"); // Redis client

// const BATCH_SIZE = 5000;        // MySQL batch size
// const ES_CHUNK_SIZE = 5000;     // Elasticsearch chunk size
// const ES_CONCURRENCY = 5;       // concurrent ES requests

// // Flexible row hash: can accept object or array
// function computeRowHash(input) {
//   let values;
//   if (Array.isArray(input)) {
//     values = input.map(v => v || "");
//   } else {
//     values = Object.values(input).map(v => v || "");
//   }
//   return crypto.createHash("sha1").update(values.join("|")).digest("hex");
// }

// async function processBatch(tableName, batch, bulkIndexFn, redisKey) {
//   if (!batch.length) return 0;

//   const cols = Object.keys(batch[0]);
//   const placeholders = "(" + cols.map(() => "?").join(",") + ")";
//   const values = batch.flatMap(obj => Object.values(obj));

//   const [result] = await pool.query(
//     `INSERT IGNORE INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
//     values
//   );

//   const insertedCount = result.affectedRows;

//   if (insertedCount > 0) {
//     const [insertedRows] = await pool.query(
//       `SELECT * FROM ${tableName} ORDER BY id DESC LIMIT ?`,
//       [insertedCount]
//     );

//     // Fully concurrent ES indexing
//     const limit = pLimit(ES_CONCURRENCY);
//     const tasks = [];
//     for (let i = 0; i < insertedRows.length; i += ES_CHUNK_SIZE) {
//       const chunk = insertedRows.slice(i, i + ES_CHUNK_SIZE);
//       tasks.push(limit(() => bulkIndexFn(chunk)));
//     }
//     await Promise.all(tasks);
//   }

//   // Update Redis progress
//   if (redisKey) {
//     await redisClient.incrby(redisKey, insertedCount);
//   }

//   return insertedCount;
// }

// async function uploadCSV(req, res, tableName, parseRowFn, bulkIndexFn) {
//   try {
//     if (!req.file) return res.status(400).json({ success: false, message: "CSV file is required" });

//     const filePath = path.resolve(req.file.path);
//     let batch = [];
//     let totalInserted = 0;
//     let rowCount = 0;

//     // Redis key for progress tracking
//     const redisKey = `upload_progress:${req.user.id}:${tableName}`;
//     await redisClient.set(redisKey, 0);

//     const stream = fs.createReadStream(filePath).pipe(csv.parse({ headers: true, ignoreEmpty: true }));

//     for await (const row of stream) {
//       rowCount++;
//       const obj = parseRowFn(row);
//       batch.push(obj);

//       if (batch.length >= BATCH_SIZE) {
//         totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
//         console.log(`[${tableName}] Processed ${rowCount} rows, inserted ${totalInserted}`);
//         batch = [];
//       }
//     }

//     // Process remaining batch
//     if (batch.length > 0) {
//       totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
//       console.log(`[${tableName}] Final batch processed, total inserted: ${totalInserted}`);
//     }

//     // Delete CSV file
//     fs.unlink(filePath, (err) => {
//       if (err) console.error("Failed to delete CSV:", err);
//     });

//     res.json({
//       success: true,
//       message: `${totalInserted} new ${tableName} uploaded (duplicates skipped)`
//     });
//   } catch (err) {
//     console.error(`Upload ${tableName} Error:`, err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// }

// // ------------------- CONTACT UPLOAD ------------------- //
// const uploadContacts = (req, res) => {
//   uploadCSV(req, res, "contacts", row => {
//     const obj = {
//       website: row.Website || null,
//       email_address: row["E-mail Address"] || null,
//       domain: row.Domain || null,
//       email_status: row["Email Status"] || null,
//       last_verified: row["Last Verified"] || null,
//       full_name: row["Full Name"] || null,
//       first_name: row["First Name"] || null,
//       middle_name: row["Middle Name"] || null,
//       last_name: row["Last Name"] || null,
//       job_title: row["Job Title"] || null,
//       direct_dial: row["Direct dial"] || null,
//       linkedin_url: row["Linkedin URL"] || null,
//       city: row.City || null,
//       country: row.Country || null,
//       state: row.State || null,
//       zip_code: row["Zip Code"] || null,
//       linkedin_connections: row["No of Linkedin Connections"] || null,
//       gender: row.Gender || null,
//       experience: row.Experience || null,
//       updated_date: row["Updated Date"] || null,
//       years_in_current_role: row["Years in Current role"] || null,
//       previous_role_1: row["Previous Role - 1"] || null,
//       previous_company_1: row["Previous Company - 1"] || null,
//       previous_role_2: row["Previous Role - 2"] || null,
//       previous_company_2: row["Previous Company - 2"] || null,
//       previous_role_3: row["Previous Role - 3"] || null,
//       previous_company_3: row["Previous Company - 3"] || null,
//       previous_role_4: row["Previous Role - 4"] || null,
//       previous_company_4: row["Previous Company - 4"] || null,
//       previous_role_5: row["Previous Role - 5"] || null,
//       previous_company_5: row["Previous Company - 5"] || null,
//       company_id: row["Company ID"] || null
//     };

//     // ✅ Deduplication for contacts already done on row_hash of whole object
//     obj.row_hash = computeRowHash(obj);
//     return obj;
//   }, bulkIndexContacts);
// };

// // ------------------- COMPANY UPLOAD ------------------- //
// const uploadCompanies = (req, res) => {
//   uploadCSV(req, res, "companies", row => {
//     const obj = {
//       website: row.Website || null,
//       company_name: row["Company Name"] || null,
//       sub_industry: row["Sub Industry"] || null,
//       industry: row.Industry || null,
//       founded_year: row["Founded Year"] || null,
//       company_city: row["Company City"] || null,
//       company_state: row["Company State"] || null,
//       company_postal_code: row["Company Postal Code"] || null,
//       company_country: row["Company Country"] || null,
//       company_linkedin_url: row["Company Linkedin Url"] || null,
//       twitter_url: row["Twitter Url"] || null,
//       facebook_url: row["Facebook Url"] || null,
//       locations_details: row["Number of locations with details"] || null,
//       sic_codes: row["SIC Codes"] || null,
//       naics: row.NAICS || null,
//       hq: row.HQ || null,
//       associated_websites: row["Associated Websites"] || null,
//       associated_names: row["Associated names"] || null,
//       technology_spent: row["Technology spent"] || null,
//       web_technology_spent: row["Web technology spent"] || null,
//       tech_stack: row["Tech stack"] || null,
//       ownership_type: row["Public/Private/Gov"] || null,
//       last_updated: row["Last Updated"] || null,
//       product_based: row["Product based"] || null,
//       industry_served: row["Industry Served"] || null,
//       specialization: row.Specialization || null,
//       linkedin_employees: row["No of Employees on Linkedin"] || null,
//       actual_employee_size: row["Actual Employee Size (On Linkedin)"] || null,
//     };

//     // ✅ Deduplication: row_hash only from website
//     obj.row_hash = computeRowHash([obj.website]);

//     return obj;
//   }, bulkIndexCompanies);
// };

// // ------------------- UPLOAD PROGRESS API ------------------- //
// const getUploadProgress = async (req, res) => {
//   try {
//     const { table } = req.params;
//     const redisKey = `upload_progress:${req.user.id}:${table}`;
//     const progress = await redisClient.get(redisKey) || 0;
//     res.json({ success: true, inserted: parseInt(progress, 10) });
//   } catch (err) {
//     console.error("Upload progress error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };


// // ------------------- DASHBOARD STATS API ------------------- //
// const getStats = async (req, res) => {
//   try {
//     const [[{ total_companies }]] = await pool.query("SELECT COUNT(*) AS total_companies FROM companies");
//     const [[{ total_contacts }]] = await pool.query("SELECT COUNT(*) AS total_contacts FROM contacts");
//     const [[{ total_industries }]] = await pool.query("SELECT COUNT(DISTINCT industry) AS total_industries FROM companies WHERE industry IS NOT NULL AND industry <> ''");
//     const [[{ total_countries }]] = await pool.query("SELECT COUNT(DISTINCT company_country) AS total_countries FROM companies WHERE company_country IS NOT NULL AND company_country <> ''");

//     res.json({
//       success: true,
//       data: {
//         total_companies,
//         total_contacts,
//         total_industries,
//         total_countries
//       }
//     });
//   } catch (err) {
//     console.error("Stats API error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// module.exports = {
//   getUploadProgress,
//   uploadCompanies,
//   uploadContacts,
//   getStats
// };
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

// ------------------- UTIL ------------------- //
function computeRowHash(input) {
  let values;
  if (Array.isArray(input)) {
    values = input.map(v => v || "");
  } else {
    values = Object.values(input).map(v => v || "");
  }
  return crypto.createHash("sha1").update(values.join("|")).digest("hex");
}

// ------------------- BATCH PROCESSING ------------------- //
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

    const limit = pLimit(ES_CONCURRENCY);
    const tasks = [];
    for (let i = 0; i < insertedRows.length; i += ES_CHUNK_SIZE) {
      const chunk = insertedRows.slice(i, i + ES_CHUNK_SIZE);
      tasks.push(limit(() => bulkIndexFn(chunk)));
    }
    await Promise.all(tasks);
  }

  if (redisKey) {
    await redisClient.incrby(redisKey, insertedCount);
  }

  return insertedCount;
}

// ------------------- CSV UPLOAD WITH LOGGING ------------------- //
async function uploadCSV(req, res, tableName, parseRowFn, bulkIndexFn, actionType = "insert") {
  let logId;
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "CSV file is required" });

    const filePath = path.resolve(req.file.path);
    let batch = [];
    let totalInserted = 0;
    let rowCount = 0;

    // Create upload log
    const [logResult] = await pool.query(
      `INSERT INTO upload_logs 
        (user_id, file_name, file_type, upload_type, action_type, status, started_at, file_path)
       VALUES (?, ?, ?, ?, ?, 'processing', NOW(), ?)`,
      [
        req.user?.id || 0,
        req.file.originalname,
        path.extname(req.file.originalname).slice(1),
        tableName,
        actionType,
        filePath
      ]
    );
    logId = logResult.insertId;

    const redisKey = `upload_progress:${req.user?.id || 0}:${tableName}`;
    await redisClient.set(redisKey, 0);

    const stream = fs.createReadStream(filePath).pipe(csv.parse({ headers: true, ignoreEmpty: true }));

    for await (const row of stream) {
      rowCount++;
      const obj = parseRowFn(row);
      batch.push(obj);

      if (batch.length >= BATCH_SIZE) {
        totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
        batch = [];
      }
    }

    if (batch.length > 0) {
      totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
    }

    // Update log after success
    await pool.query(
      `UPDATE upload_logs
       SET total_records = ?, valid_records = ?, duplicate_records = ?, status = 'completed', completed_at = NOW()
       WHERE id = ?`,
      [rowCount, totalInserted, rowCount - totalInserted, logId]
    );

    res.json({
      success: true,
      message: `${totalInserted} new ${tableName} uploaded (duplicates skipped)`,
      log_id: logId
    });

  } catch (err) {
    console.error(`Upload ${tableName} Error:`, err);

    if (logId) {
      await pool.query(
        `UPDATE upload_logs SET status = 'failed', error_message = ?, completed_at = NOW() WHERE id = ?`,
        [err.message, logId]
      );
    }

    res.status(500).json({ success: false, message: err.message });
  }
}

// ------------------- CONTACT UPLOAD ------------------- //
const uploadContacts = (req, res) => {
  const actionType = req.body.action_type || "insert";
  uploadCSV(req, res, "contacts", row => {
    const obj = {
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
    };
    obj.row_hash = computeRowHash(obj);
    return obj;
  }, bulkIndexContacts, actionType);
};

// ------------------- COMPANY UPLOAD ------------------- //
const uploadCompanies = (req, res) => {
  const actionType = req.body.action_type || "insert";
  uploadCSV(req, res, "companies", row => {
    const obj = {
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
      actual_employee_size: row["Actual Employee Size (On Linkedin)"] || null,
    };
    obj.row_hash = computeRowHash([obj.website]);
    return obj;
  }, bulkIndexCompanies, actionType);
};

// ------------------- UPLOAD PROGRESS ------------------- //
const getUploadProgress = async (req, res) => {
  try {
    const { table } = req.params;
    const redisKey = `upload_progress:${req.user?.id || 0}:${table}`;
    const progress = await redisClient.get(redisKey) || 0;
    res.json({ success: true, inserted: parseInt(progress, 10) });
  } catch (err) {
    console.error("Upload progress error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------- DASHBOARD STATS ------------------- //
const getStats = async (req, res) => {
  try {
    const [[{ total_companies }]] = await pool.query("SELECT COUNT(*) AS total_companies FROM companies");
    const [[{ total_contacts }]] = await pool.query("SELECT COUNT(*) AS total_contacts FROM contacts");
    const [[{ total_industries }]] = await pool.query("SELECT COUNT(DISTINCT industry) AS total_industries FROM companies WHERE industry IS NOT NULL AND industry <> ''");
    const [[{ total_countries }]] = await pool.query("SELECT COUNT(DISTINCT company_country) AS total_countries FROM companies WHERE company_country IS NOT NULL AND company_country <> ''");

    res.json({
      success: true,
      data: { total_companies, total_contacts, total_industries, total_countries }
    });
  } catch (err) {
    console.error("Stats API error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------- DOWNLOAD UPLOAD FILE ------------------- //
const downloadUpload = async (req, res) => {
  try {
    const { logId } = req.params;
    const [[log]] = await pool.query(
      `SELECT * FROM upload_logs WHERE id = ? AND user_id = ?`,
      [logId, req.user?.id || 0]
    );

    if (!log || !log.file_path) 
      return res.status(404).json({ success: false, message: "File not found" });

    // Record download event
    await pool.query(
      `INSERT INTO upload_logs
        (user_id, file_name, file_path, file_type, upload_type, action_type, status, started_at, completed_at)
       VALUES (?, ?, ?, ?, ?, 'download', 'completed', NOW(), NOW())`,
      [req.user?.id || 0, log.file_name, log.file_path, log.file_type, log.upload_type]
    );

    res.download(log.file_path, log.file_name);
  } catch (err) {
    console.error("Download upload error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------- LIST USER UPLOADS ------------------- //
const listUploads = async (req, res) => {
  try {
    let { page = 1, limit = 50 } = req.query;
    page = parseInt(page, 10);
    limit = parseInt(limit, 10);

    const allowedLimits = [5, 10, 25, 50];
    if (!allowedLimits.includes(limit)) limit = 50;

    const offset = (page - 1) * limit;

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM upload_logs WHERE user_id = ?`,
      [req.user?.id || 0]
    );

    const [rows] = await pool.query(
      `SELECT id, file_name, upload_type, action_type, status, total_records, valid_records, duplicate_records, started_at, completed_at
       FROM upload_logs
       WHERE user_id = ?
       ORDER BY started_at DESC
       LIMIT ? OFFSET ?`,
      [req.user?.id || 0, limit, offset]
    );

    const from = total === 0 ? 0 : offset + 1;
    const to = offset + rows.length;

    res.json({
      success: true,
      data: rows,
      pagination: {
        total,
        page,
        limit,
        from,
        to,
        totalPages: Math.ceil(total / limit),
        limitOptions: allowedLimits
      }
    });
  } catch (err) {
    console.error("List uploads error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------- INDUSTRY DISTRIBUTION ------------------- //
const getIndustryDistribution = async (req, res) => {
  try {
    const [companyIndustries] = await pool.query(`
      SELECT industry AS name, COUNT(*) AS count
      FROM companies 
      WHERE industry IS NOT NULL AND industry <> ''
      GROUP BY industry
      ORDER BY count DESC
    `);

    const [contactIndustries] = await pool.query(`
      SELECT company.industry AS name, COUNT(*) AS count
      FROM contacts AS c
      JOIN companies AS company ON c.company_id = company.id
      WHERE company.industry IS NOT NULL AND company.industry <> ''
      GROUP BY company.industry
      ORDER BY count DESC
    `);

    res.json({ success: true, data: { companies: companyIndustries, contacts: contactIndustries } });
  } catch (err) {
    console.error("Industry distribution error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------- GROWTH & PERFORMANCE ------------------- //
const getGrowthPerformance = async (req, res) => {
  try {
    const { interval = "monthly" } = req.query;
    const intervalSql = {
      daily: "DATE(completed_at)",
      weekly: "YEARWEEK(completed_at, 1)",
      monthly: "DATE_FORMAT(completed_at, '%Y-%m')",
      yearly: "YEAR(completed_at)"
    }[interval] || "DATE_FORMAT(completed_at, '%Y-%m')";

    const [companyGrowth] = await pool.query(`
      SELECT ${intervalSql} AS period, SUM(total_records) AS new_companies
      FROM upload_logs
      WHERE upload_type = 'companies'
      GROUP BY period
      ORDER BY period ASC
    `);

    const [contactGrowth] = await pool.query(`
      SELECT ${intervalSql} AS period, SUM(total_records) AS new_contacts
      FROM upload_logs
      WHERE upload_type = 'contacts'
      GROUP BY period
      ORDER BY period ASC
    `);

    res.json({ success: true, data: { companies: companyGrowth, contacts: contactGrowth } });
  } catch (err) {
    console.error("Growth & performance error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  uploadContacts,
  uploadCompanies,
  getUploadProgress,
  getStats,
  downloadUpload,
  listUploads,
  getGrowthPerformance,
  getIndustryDistribution
};
