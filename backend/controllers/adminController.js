// const pool = require("../config/dbPool");
// const { bulkIndexContacts, bulkIndexCompanies } = require("../services/esSync");
// const csv = require("fast-csv");
// const fs = require("fs");
// const path = require("path");
// const crypto = require("crypto");
// const pLimit = require("p-limit");
// const redisClient = require("../config/redis");

// const BATCH_SIZE = 5000;        // MySQL batch size
// const ES_CHUNK_SIZE = 5000;     // Elasticsearch chunk size
// const ES_CONCURRENCY = 5;       // concurrent ES requests

// // ------------------- UTIL ------------------- //
// function computeRowHash(input) {
//   let values;
//   if (Array.isArray(input)) {
//     values = input.map(v => v || "");
//   } else {
//     values = Object.values(input).map(v => v || "");
//   }
//   return crypto.createHash("sha1").update(values.join("|")).digest("hex");
// }

// // ------------------- BATCH PROCESSING ------------------- //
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

//     const limit = pLimit(ES_CONCURRENCY);
//     const tasks = [];
//     for (let i = 0; i < insertedRows.length; i += ES_CHUNK_SIZE) {
//       const chunk = insertedRows.slice(i, i + ES_CHUNK_SIZE);
//       tasks.push(limit(() => bulkIndexFn(chunk)));
//     }
//     await Promise.all(tasks);
//   }

//   if (redisKey) {
//     await redisClient.incrby(redisKey, insertedCount);
//   }

//   return insertedCount;
// }

// // ------------------- CSV UPLOAD WITH LOGGING ------------------- //
// async function uploadCSV(req, res, tableName, parseRowFn, bulkIndexFn, actionType = "insert") {
//   let logId;
//   try {
//     if (!req.file) return res.status(400).json({ success: false, message: "CSV file is required" });
    
// const filePath = path.relative(UPLOADS_ROOT, path.resolve(req.file.path));
//     let batch = [];
//     let totalInserted = 0;
//     let rowCount = 0;

//     // Create upload log
//     const [logResult] = await pool.query(
//       `INSERT INTO upload_logs 
//         (user_id, file_name, file_type, upload_type, action_type, status, started_at, file_path)
//        VALUES (?, ?, ?, ?, ?, 'processing', NOW(), ?)`,
//       [
//         req.user?.id || 0,
//         req.file.originalname,
//         path.extname(req.file.originalname).slice(1),
//         tableName,
//         actionType,
//         filePath
//       ]
//     );
//     logId = logResult.insertId;

//     const redisKey = `upload_progress:${req.user?.id || 0}:${tableName}`;
//     await redisClient.set(redisKey, 0);

//     const stream = fs.createReadStream(filePath).pipe(csv.parse({ headers: true, ignoreEmpty: true }));

//     for await (const row of stream) {
//       rowCount++;
//       const obj = parseRowFn(row);
//       batch.push(obj);

//       if (batch.length >= BATCH_SIZE) {
//         totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
//         batch = [];
//       }
//     }

//     if (batch.length > 0) {
//       totalInserted += await processBatch(tableName, batch, bulkIndexFn, redisKey);
//     }

//     // Update log after success
//     await pool.query(
//       `UPDATE upload_logs
//        SET total_records = ?, valid_records = ?, duplicate_records = ?, status = 'completed', completed_at = NOW()
//        WHERE id = ?`,
//       [rowCount, totalInserted, rowCount - totalInserted, logId]
//     );

//     res.json({
//       success: true,
//       message: `${totalInserted} new ${tableName} uploaded (duplicates skipped)`,
//       log_id: logId
//     });

//   } catch (err) {
//     console.error(`Upload ${tableName} Error:`, err);

//     if (logId) {
//       await pool.query(
//         `UPDATE upload_logs SET status = 'failed', error_message = ?, completed_at = NOW() WHERE id = ?`,
//         [err.message, logId]
//       );
//     }

//     res.status(500).json({ success: false, message: err.message });
//   }
// }

// // ------------------- CONTACT UPLOAD ------------------- //
// const uploadContacts = (req, res) => {
//   const actionType = req.body.action_type || "insert";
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
//     obj.row_hash = computeRowHash(obj);
//     return obj;
//   }, bulkIndexContacts, actionType);
// };

// // ------------------- COMPANY UPLOAD ------------------- //
// const uploadCompanies = (req, res) => {
//   const actionType = req.body.action_type || "insert";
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
//     obj.row_hash = computeRowHash([obj.website]);
//     return obj;
//   }, bulkIndexCompanies, actionType);
// };

// // ------------------- UPLOAD PROGRESS ------------------- //
// const getUploadProgress = async (req, res) => {
//   try {
//     const { table } = req.params;
//     const redisKey = `upload_progress:${req.user?.id || 0}:${table}`;
//     const progress = await redisClient.get(redisKey) || 0;
//     res.json({ success: true, inserted: parseInt(progress, 10) });
//   } catch (err) {
//     console.error("Upload progress error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ------------------- DASHBOARD STATS ------------------- //
// const getStats = async (req, res) => {
//   try {
//     const [[{ total_companies }]] = await pool.query("SELECT COUNT(*) AS total_companies FROM companies");
//     const [[{ total_contacts }]] = await pool.query("SELECT COUNT(*) AS total_contacts FROM contacts");
//     const [[{ total_industries }]] = await pool.query("SELECT COUNT(DISTINCT industry) AS total_industries FROM companies WHERE industry IS NOT NULL AND industry <> ''");
//     const [[{ total_countries }]] = await pool.query("SELECT COUNT(DISTINCT company_country) AS total_countries FROM companies WHERE company_country IS NOT NULL AND company_country <> ''");

//     res.json({
//       success: true,
//       data: { total_companies, total_contacts, total_industries, total_countries }
//     });
//   } catch (err) {
//     console.error("Stats API error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ------------------- DOWNLOAD UPLOAD FILE ------------------- //
// const downloadUpload = async (req, res) => {
//   try {
//     const { logId } = req.params;
//     const [[log]] = await pool.query(
//       `SELECT * FROM upload_logs WHERE id = ? AND user_id = ?`,
//       [logId, req.user?.id || 0]
//     );

//     if (!log || !log.file_path) 
//       return res.status(404).json({ success: false, message: "File not found" });

//     // Record download event
//     await pool.query(
//       `INSERT INTO upload_logs
//         (user_id, file_name, file_path, file_type, upload_type, action_type, status, started_at, completed_at)
//        VALUES (?, ?, ?, ?, ?, 'download', 'completed', NOW(), NOW())`,
//       [req.user?.id || 0, log.file_name, log.file_path, log.file_type, log.upload_type]
//     );

//     res.download(log.file_path, log.file_name);
//   } catch (err) {
//     console.error("Download upload error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ------------------- LIST USER UPLOADS ------------------- //
// const listUploads = async (req, res) => {
//   try {
//     let { page = 1, limit = 50 } = req.query;
//     page = parseInt(page, 10);
//     limit = parseInt(limit, 10);

//     const allowedLimits = [5, 10, 25, 50];
//     if (!allowedLimits.includes(limit)) limit = 50;

//     const offset = (page - 1) * limit;

//     const [[{ total }]] = await pool.query(
//       `SELECT COUNT(*) AS total FROM upload_logs WHERE user_id = ?`,
//       [req.user?.id || 0]
//     );

//     const [rows] = await pool.query(
//       `SELECT id, file_name, upload_type, action_type, status, total_records, valid_records, duplicate_records, started_at, completed_at
//        FROM upload_logs
//        WHERE user_id = ?
//        ORDER BY started_at DESC
//        LIMIT ? OFFSET ?`,
//       [req.user?.id || 0, limit, offset]
//     );

//     const from = total === 0 ? 0 : offset + 1;
//     const to = offset + rows.length;

//     res.json({
//       success: true,
//       data: rows,
//       pagination: {
//         total,
//         page,
//         limit,
//         from,
//         to,
//         totalPages: Math.ceil(total / limit),
//         limitOptions: allowedLimits
//       }
//     });
//   } catch (err) {
//     console.error("List uploads error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ------------------- INDUSTRY DISTRIBUTION ------------------- //
// const getIndustryDistribution = async (req, res) => {
//   try {
//     const [companyIndustries] = await pool.query(`
//       SELECT industry AS name, COUNT(*) AS count
//       FROM companies 
//       WHERE industry IS NOT NULL AND industry <> ''
//       GROUP BY industry
//       ORDER BY count DESC
//     `);

//     const [contactIndustries] = await pool.query(`
//       SELECT company.industry AS name, COUNT(*) AS count
//       FROM contacts AS c
//       JOIN companies AS company ON c.company_id = company.id
//       WHERE company.industry IS NOT NULL AND company.industry <> ''
//       GROUP BY company.industry
//       ORDER BY count DESC
//     `);

//     res.json({ success: true, data: { companies: companyIndustries, contacts: contactIndustries } });
//   } catch (err) {
//     console.error("Industry distribution error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ------------------- GROWTH & PERFORMANCE ------------------- //
// const getGrowthPerformance = async (req, res) => {
//   try {
//     const { interval = "monthly" } = req.query;
//     const intervalSql = {
//       daily: "DATE(completed_at)",
//       weekly: "YEARWEEK(completed_at, 1)",
//       monthly: "DATE_FORMAT(completed_at, '%Y-%m')",
//       yearly: "YEAR(completed_at)"
//     }[interval] || "DATE_FORMAT(completed_at, '%Y-%m')";

//     const [companyGrowth] = await pool.query(`
//       SELECT ${intervalSql} AS period, SUM(total_records) AS new_companies
//       FROM upload_logs
//       WHERE upload_type = 'companies'
//       GROUP BY period
//       ORDER BY period ASC
//     `);

//     const [contactGrowth] = await pool.query(`
//       SELECT ${intervalSql} AS period, SUM(total_records) AS new_contacts
//       FROM upload_logs
//       WHERE upload_type = 'contacts'
//       GROUP BY period
//       ORDER BY period ASC
//     `);

//     res.json({ success: true, data: { companies: companyGrowth, contacts: contactGrowth } });
//   } catch (err) {
//     console.error("Growth & performance error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // ------------------- USER UPLOAD SUMMARY STATS ------------------- //
// const getUserUploadSummary = async (req, res) => {
//   try {
//     const userId = req.user?.id;
//     if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

//     // Total uploads (insert + update)
//     const [[{ total_uploads }]] = await pool.query(`
//       SELECT COUNT(*) AS total_uploads
//       FROM upload_logs
//       WHERE user_id = ?
//         AND action_type IN ('insert', 'update')
//     `, [userId]);

//     // Successful uploads (completed ones)
//     const [[{ successful_uploads }]] = await pool.query(`
//       SELECT COUNT(*) AS successful_uploads
//       FROM upload_logs
//       WHERE user_id = ?
//         AND status = 'completed'
//         AND action_type IN ('insert', 'update')
//     `, [userId]);

//     // Total valid company records
//     const [[{ total_company_records }]] = await pool.query(`
//       SELECT COALESCE(SUM(valid_records), 0) AS total_company_records
//       FROM upload_logs
//       WHERE user_id = ?
//         AND upload_type = 'companies'
//         AND status = 'completed'
//         AND action_type IN ('insert', 'update')
//     `, [userId]);

//     // Total valid contact records
//     const [[{ total_contact_records }]] = await pool.query(`
//       SELECT COALESCE(SUM(valid_records), 0) AS total_contact_records
//       FROM upload_logs
//       WHERE user_id = ?
//         AND upload_type = 'contacts'
//         AND status = 'completed'
//         AND action_type IN ('insert', 'update')
//     `, [userId]);

//     res.json({
//       success: true,
//       data: {
//         total_uploads,
//         successful_uploads,
//         total_company_records,
//         total_contact_records,
//       },
//     });
//   } catch (err) {
//     console.error("User upload summary error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };





// // ------------------- BULK UPDATE UTIL ------------------- //
// async function bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey) {
//   if (!batch.length) return 0;

//   // Get list of websites to update
//   const websites = batch.map(row => row.website).filter(Boolean);
//   if (!websites.length) return 0;

//   // Fetch existing websites in DB
//   const [existingRows] = await pool.query(
//     `SELECT website FROM ${tableName} WHERE website IN (?)`,
//     [websites]
//   );
//   const existingWebsites = new Set(existingRows.map(r => r.website));

//   // Filter only rows that exist
//   const rowsToUpdate = batch.filter(r => existingWebsites.has(r.website));
//   if (!rowsToUpdate.length) return 0;

//   const columns = Object.keys(rowsToUpdate[0]).filter(c => c !== "website");
//   const cases = columns.map(col => {
//     let sql = `\`${col}\` = CASE \`website\``;
//     for (const row of rowsToUpdate) {
//       // Always overwrite with whatever is in the file (including empty/null)
//       const value = row[col] !== undefined ? pool.escape(row[col]) : "NULL";
//       sql += ` WHEN ${pool.escape(row.website)} THEN ${value}`;
//     }
//     sql += " ELSE `" + col + "` END";
//     return sql;
//   });

//   const updateSql = `
//     UPDATE ${tableName} 
//     SET ${cases.join(", ")}
//     WHERE website IN (?)
//   `;
//   const [result] = await pool.query(updateSql, [rowsToUpdate.map(r => r.website)]);

//   // Update Redis progress
//   if (redisKey) {
//     await redisClient.incrby(redisKey, result.affectedRows);
//   }

//   // ---- Bulk update Elasticsearch safely ---- //
//   const limit = pLimit(ES_CONCURRENCY);
//   const tasks = [];
//   for (let i = 0; i < rowsToUpdate.length; i += ES_CHUNK_SIZE) {
//     const chunk = rowsToUpdate.slice(i, i + ES_CHUNK_SIZE);
//     tasks.push(limit(() => safeBulkIndex(chunk, bulkIndexFn)));
//   }
//   await Promise.all(tasks);

//   return result.affectedRows;
// }

// // Defensive wrapper for Elasticsearch bulk operations
// async function safeBulkIndex(dataChunk, bulkIndexFn) {
//   try {
//     const validChunk = dataChunk.filter(r => r.website);
//     if (!validChunk.length) return;
//     await bulkIndexFn(validChunk);
//   } catch (err) {
//     console.error("⚠️ Elasticsearch bulk index failed for chunk:", err.message);
//   }
// }

// // ------------------- CSV UPDATE WITH LOGGING ------------------- //
// async function updateCSV(req, res, tableName, parseRowFn, bulkIndexFn) {
//   let logId;
//   try {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: "CSV/XLS file is required" });
//     }
// const filePath = path.relative(UPLOADS_ROOT, path.resolve(req.file.path));
//     let batch = [];
//     let totalUpdated = 0;
//     let rowCount = 0;

//     // Create update log
//     const [logResult] = await pool.query(
//       `INSERT INTO upload_logs 
//         (user_id, file_name, file_type, upload_type, action_type, status, started_at, file_path)
//        VALUES (?, ?, ?, ?, 'update', 'processing', NOW(), ?)`,
//       [
//         req.user?.id || 0,
//         req.file.originalname,
//         path.extname(req.file.originalname).slice(1),
//         tableName,
//         filePath
//       ]
//     );
//     logId = logResult.insertId;

//     const redisKey = `upload_progress:${req.user?.id || 0}:${tableName}`;
//     await redisClient.set(redisKey, 0);

//     const stream = fs.createReadStream(filePath).pipe(
//       csv.parse({ headers: true, ignoreEmpty: true })
//     );

//     for await (const row of stream) {
//       rowCount++;
//       const obj = parseRowFn(row);
//       if (obj && obj.website) batch.push(obj);

//       if (batch.length >= BATCH_SIZE) {
//         totalUpdated += await bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey);
//         batch = [];
//       }
//     }

//     if (batch.length > 0) {
//       totalUpdated += await bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey);
//     }

//     // Update log after success
//     await pool.query(
//       `UPDATE upload_logs
//        SET total_records = ?, valid_records = ?, duplicate_records = ?, status = 'completed', completed_at = NOW()
//        WHERE id = ?`,
//       [rowCount, totalUpdated, rowCount - totalUpdated, logId]
//     );

//     res.json({
//       success: true,
//       message: `${totalUpdated} ${tableName} updated successfully`,
//       log_id: logId
//     });

//   } catch (err) {
//     console.error(`❌ Update ${tableName} Error:`, err);
//     if (logId) {
//       await pool.query(
//         `UPDATE upload_logs SET status = 'failed', error_message = ?, completed_at = NOW() WHERE id = ?`,
//         [err.message, logId]
//       );
//     }
//     res.status(500).json({ success: false, message: err.message });
//   }
// }

// // ------------------- DATE UTILITY ------------------- //
// function parseDate(value) {
//   if (!value) return null;

//   // Check for DD-MM-YYYY format
//   const parts = value.split("-").map(p => p.trim());
//   if (parts.length === 3) {
//     let [dd, mm, yyyy] = parts;
//     if (!isNaN(dd) && !isNaN(mm) && !isNaN(yyyy)) {
//       // Convert to number before padding
//       dd = String(Number(dd)).padStart(2, "0");
//       mm = String(Number(mm)).padStart(2, "0");
//       yyyy = String(Number(yyyy)).padStart(4, "0");
//       return `${yyyy}-${mm}-${dd}`;
//     }
//   }

//   // fallback: return as is if already YYYY-MM-DD
//   return value;
// }


// // ------------------- CONTACT UPDATE ------------------- //
// const updateContacts = (req, res) => {
//   updateCSV(req, res, "contacts", row => {
//     const obj = {
//       website: row.Website || null,
//       email_address: row["E-mail Address"] || null,
//       domain: row.Domain || null,
//       email_status: row["Email Status"] || null,
//       last_verified: parseDate(row["Last Verified"]),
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
//       updated_date: parseDate(row["Updated Date"]),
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

//     // ❌ DO NOT set row_hash for updates to prevent duplicate error
//     // obj.row_hash = computeRowHash(obj);

//     return obj;
//   }, bulkIndexContacts);
// };



// // ------------------- COMPANY UPDATE ------------------- //
// const updateCompanies = (req, res) => {
//   updateCSV(req, res, "companies", row => {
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
//     obj.row_hash = computeRowHash(obj);
//     return obj;
//   }, bulkIndexCompanies);
// };


// module.exports = {
//   uploadContacts,
//   uploadCompanies,
//   getUploadProgress,
//   getStats,
//   downloadUpload,
//   listUploads,
//   getGrowthPerformance,
//   getIndustryDistribution,
//   getUserUploadSummary,
//   updateContacts,
//   updateCompanies
// };



const pool = require("../config/dbPool");
const { bulkIndexContacts, bulkIndexCompanies } = require("../services/esSync");
const csv = require("fast-csv");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const pLimit = require("p-limit");
const redisClient = require("../config/redis");
const UPLOADS_ROOT = path.join(__dirname, "../uploads");
const normalizeHeaders = require("../utils/normalizeHeaders");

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

  // const [result] = await pool.query(
  //   `INSERT IGNORE INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
  //   values
  // );
   const [result] = await pool.query(
    `INSERT INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`,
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
    
    // const filePath = path.relative(UPLOADS_ROOT, path.resolve(req.file.path));
    const filePath = path.resolve(req.file.path); 
    let batch = [];
    let totalInserted = 0;
    let rowCount = 0;

    // Create upload log
    const [logResult] = await pool.query(
      `INSERT INTO activity_logs 
        (user_id, file_name, file_type, upload_type, action_type, status, started_at, file_path, related_type, event_type)
       VALUES (?, ?, ?, ?, ?, 'processing', NOW(), ?, 'upload', 'uploaded')`,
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
      const obj = await parseRowFn(row);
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
      `UPDATE activity_logs
       SET total_records = ?, valid_records = ?, duplicate_records = ?, status = 'completed', completed_at = NOW(), event_type = 'inserted'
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
        `UPDATE activity_logs SET status = 'failed', error_message = ?, completed_at = NOW(), event_type = 'failed' WHERE id = ?`,
        [err.message, logId]
      );
    }

    res.status(500).json({ success: false, message: err.message });
  }
}

// ------------------- CONTACT UPLOAD ------------------- //

// const uploadContacts = (req, res) => {
//   const actionType = req.body.action_type || "insert";
//   uploadCSV(req, res, "contacts", async (row) => {
//     const r = normalizeHeaders(row);

//     // Auto-fetch company_name if not provided
//     let companyName = r.companyname;
//     if (!companyName && r.website) {
//       const [company] = await pool.query(
//         "SELECT company_name FROM companies WHERE website = ? LIMIT 1",
//         [r.website]
//       );
//       companyName = company?.[0]?.company_name || null;
//     }

   
//     const obj = {
//       website: row.Website,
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
//       company_id: row["Company ID"] || null,
//       company_name: row["Company Name"] || null
//     };
//     obj.row_hash = computeRowHash(obj);
//     return obj;
//   }, bulkIndexContacts, actionType);
// };

const uploadContacts = (req, res) => {
  const actionType = req.body.action_type || "insert";

  uploadCSV(req, res, "contacts", async row => {
    const r = normalizeHeaders(row);

    let companyName = r.companyname;
    if (!companyName && r.website) {
      const [company] = await pool.query(
        "SELECT company_name FROM companies WHERE website = ? LIMIT 1",
        [r.website]
      );
      companyName = company?.[0]?.company_name || null;
    }

    const obj = {
      website: r.website || null,
      company_name: companyName || null,
      email_address: r.emailaddress || null,
      domain: r.domain || null,
      email_status: r.emailstatus || null,
      last_verified: parseDate(r.lastverified),
      full_name: r.fullname || null,
      first_name: r.firstname || null,
      middle_name: r.middlename?.trim() || null,
      last_name: r.lastname || null,
      job_title: r.jobtitle || null,
      direct_dial: r.directdial || null,
      linkedin_url: r.linkedinurl || null,
      city: r.city || null,
      country: r.country || null,
      state: r.state || null,
      zip_code: r.zipcode || null,
      linkedin_connections: r.linkedinconnections ? parseInt(r.linkedinconnections, 10) : null,
      gender: r.gender || null,
      experience: r.experience || null,
      updated_date: parseDate(r.updateddate),
      years_in_current_role: r.yearsincurrentrole ? parseInt(r.yearsincurrentrole, 10) : null,
      previous_role_1: r.previousrole1 || null,
      previous_company_1: r.previouscompany1 || null,
      previous_role_2: r.previousrole2 || null,
      previous_company_2: r.previouscompany2 || null,
      previous_role_3: r.previousrole3 || null,
      previous_company_3: r.previouscompany3 || null,
      previous_role_4: r.previousrole4 || null,
      previous_company_4: r.previouscompany4 || null,
      previous_role_5: r.previousrole5 || null,
      previous_company_5: r.previouscompany5 || null,
      company_id: r.companyid || null
    };

    // ✅ always generate row_hash (never empty row again)
    obj.row_hash = computeRowHash(obj);

    return obj;
  }, bulkIndexContacts, actionType);
};


// // ------------------- COMPANY UPLOAD ------------------- //
// const uploadCompanies = (req, res) => {
//   const actionType = req.body.action_type || "insert";
//   uploadCSV(req, res, "companies", row => {
//     const obj = {
//       website: row.Website,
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
//     obj.row_hash = computeRowHash([obj.website]);
//     return obj;
//   }, bulkIndexCompanies, actionType);
// };

const uploadCompanies = (req, res) => {
  const actionType = req.body.action_type || "insert";

  uploadCSV(req, res, "companies", row => {
    const r = normalizeHeaders(row); // normalize all headers

    // Ensure website is not null (required)
    if (!r.website) {
      throw new Error(`Website is required for row: ${JSON.stringify(row)}`);
    }

    const obj = {
      website: r.website || null,
      company_name: r.companyname || null,
      sub_industry: r.subindustry || null,
      industry: r.industry || null,
      founded_year: r.foundedyear ? parseInt(r.foundedyear, 10) : null,
      company_city: r.companycity || null,
      company_state: r.companystate || null,
      company_postal_code: r.companypostalcode || null,
      company_country: r.companycountry || null,
      company_linkedin_url: r.companylinkedinurl || null,
      twitter_url: r.twitterurl || null,
      facebook_url: r.facebookurl || null,
      locations_details: r.locationdetails || null,
      sic_codes: r.siccodes || null,
      naics: r.naics || null,
      hq: r.hq || null,
      associated_websites: r.associatedwebsites || null,
      associated_names: r.associatednames || null,
      technology_spent: r.technologyspent || null,
      web_technology_spent: r.webtechnologyspent || null,
      tech_stack: r.techstack || null,
      ownership_type: r.ownershiptype || null,
      last_updated: parseDate(r.lastupdated),
      product_based: r.productbased || null,
      industry_served: r.industryserved || null,
      specialization: r.specialization || null,
      linkedin_employees: r.linkedinemployees?.trim() || null,
      actual_employee_size: r.actualemployeesize?.trim() || null, 
    };

    // Row hash based on website + company_name to avoid duplicates
    obj.row_hash = computeRowHash([obj.website, obj.company_name]);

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
      `SELECT * FROM activity_logs WHERE id = ? AND user_id = ?`,
      [logId, req.user?.id || 0]
    );

    if (!log || !log.file_path) 
      return res.status(404).json({ success: false, message: "File not found" });

    // Record download event
    await pool.query(
      `INSERT INTO activity_logs
        (user_id, file_name, file_path, file_type, upload_type, action_type, status, started_at, completed_at, related_type, event_type)
       VALUES (?, ?, ?, ?, ?, 'download', 'completed', NOW(), NOW(), 'upload', 'downloaded')`,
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
      `SELECT COUNT(*) AS total FROM activity_logs WHERE user_id = ? AND related_type = 'upload'`,
      [req.user?.id || 0]
    );

    const [rows] = await pool.query(
      `SELECT id, file_name, upload_type, action_type, status, total_records, valid_records, duplicate_records, started_at, completed_at
       FROM activity_logs
       WHERE user_id = ? AND related_type = 'upload'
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
      FROM activity_logs
      WHERE upload_type = 'companies' AND related_type = 'upload'
      GROUP BY period
      ORDER BY period ASC
    `);

    const [contactGrowth] = await pool.query(`
      SELECT ${intervalSql} AS period, SUM(total_records) AS new_contacts
      FROM activity_logs
      WHERE upload_type = 'contacts' AND related_type = 'upload'
      GROUP BY period
      ORDER BY period ASC
    `);

    res.json({ success: true, data: { companies: companyGrowth, contacts: contactGrowth } });
  } catch (err) {
    console.error("Growth & performance error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------- USER UPLOAD SUMMARY STATS ------------------- //
const getUserUploadSummary = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized" });

    // Total uploads (insert + update)
    const [[{ total_uploads }]] = await pool.query(`
      SELECT COUNT(*) AS total_uploads
      FROM activity_logs
      WHERE user_id = ?
        AND action_type IN ('insert', 'update')
        AND related_type = 'upload'
    `, [userId]);

    // Successful uploads (completed ones)
    const [[{ successful_uploads }]] = await pool.query(`
      SELECT COUNT(*) AS successful_uploads
      FROM activity_logs
      WHERE user_id = ?
        AND status = 'completed'
        AND action_type IN ('insert', 'update')
        AND related_type = 'upload'
    `, [userId]);

    // Total valid company records
    const [[{ total_company_records }]] = await pool.query(`
      SELECT COALESCE(SUM(valid_records), 0) AS total_company_records
      FROM activity_logs
      WHERE user_id = ?
        AND upload_type = 'companies'
        AND status = 'completed'
        AND action_type IN ('insert', 'update')
        AND related_type = 'upload'
    `, [userId]);

    // Total valid contact records
    const [[{ total_contact_records }]] = await pool.query(`
      SELECT COALESCE(SUM(valid_records), 0) AS total_contact_records
      FROM activity_logs
      WHERE user_id = ?
        AND upload_type = 'contacts'
        AND status = 'completed'
        AND action_type IN ('insert', 'update')
        AND related_type = 'upload'
    `, [userId]);

    res.json({
      success: true,
      data: {
        total_uploads,
        successful_uploads,
        total_company_records,
        total_contact_records,
      },
    });
  } catch (err) {
    console.error("User upload summary error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------- BULK UPDATE UTIL ------------------- //
async function bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey) {
  if (!batch.length) return 0;

  // Get list of websites to update
  const websites = batch.map(row => row.website).filter(Boolean);
  if (!websites.length) return 0;

  // Fetch existing websites in DB
  const [existingRows] = await pool.query(
    `SELECT website FROM ${tableName} WHERE website IN (?)`,
    [websites]
  );
  const existingWebsites = new Set(existingRows.map(r => r.website));

  // Filter only rows that exist
  const rowsToUpdate = batch.filter(r => existingWebsites.has(r.website));
  if (!rowsToUpdate.length) return 0;

  const columns = Object.keys(rowsToUpdate[0]).filter(c => c !== "website");
  const cases = columns.map(col => {
    let sql = `\`${col}\` = CASE \`website\``;
    for (const row of rowsToUpdate) {
      // Always overwrite with whatever is in the file (including empty/null)
      const value = row[col] !== undefined ? pool.escape(row[col]) : "NULL";
      sql += ` WHEN ${pool.escape(row.website)} THEN ${value}`;
    }
    sql += " ELSE `" + col + "` END";
    return sql;
  });

  const updateSql = `
    UPDATE ${tableName} 
    SET ${cases.join(", ")}
    WHERE website IN (?)
  `;
  const [result] = await pool.query(updateSql, [rowsToUpdate.map(r => r.website)]);

  // Update Redis progress
  if (redisKey) {
    await redisClient.incrby(redisKey, result.affectedRows);
  }

  // ---- Bulk update Elasticsearch safely ---- //
  const limit = pLimit(ES_CONCURRENCY);
  const tasks = [];
  for (let i = 0; i < rowsToUpdate.length; i += ES_CHUNK_SIZE) {
    const chunk = rowsToUpdate.slice(i, i + ES_CHUNK_SIZE);
    tasks.push(limit(() => safeBulkIndex(chunk, bulkIndexFn)));
  }
  await Promise.all(tasks);

  return result.affectedRows;
}

// Defensive wrapper for Elasticsearch bulk operations
async function safeBulkIndex(dataChunk, bulkIndexFn) {
  try {
    const validChunk = dataChunk.filter(r => r.website);
    if (!validChunk.length) return;
    await bulkIndexFn(validChunk);
  } catch (err) {
    console.error("⚠️ Elasticsearch bulk index failed for chunk:", err.message);
  }
}

// ------------------- CSV UPDATE WITH LOGGING ------------------- //
async function updateCSV(req, res, tableName, parseRowFn, bulkIndexFn) {
  let logId;
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "CSV/XLS file is required" });
    }
    // const filePath = path.relative(UPLOADS_ROOT, path.resolve(req.file.path));
    const filePath = path.resolve(req.file.path); 
    let batch = [];
    let totalUpdated = 0;
    let rowCount = 0;

    // Create update log
    const [logResult] = await pool.query(
      `INSERT INTO activity_logs 
        (user_id, file_name, file_type, upload_type, action_type, status, started_at, file_path, related_type, event_type)
       VALUES (?, ?, ?, ?, 'update', 'processing', NOW(), ?, 'upload', 'uploaded')`,
      [
        req.user?.id || 0,
        req.file.originalname,
        path.extname(req.file.originalname).slice(1),
        tableName,
        filePath
      ]
    );
    logId = logResult.insertId;

    const redisKey = `upload_progress:${req.user?.id || 0}:${tableName}`;
    await redisClient.set(redisKey, 0);

    const stream = fs.createReadStream(filePath).pipe(
      csv.parse({ headers: true, ignoreEmpty: true })
    );

    for await (const row of stream) {
      rowCount++;
      const obj = await parseRowFn(row);

      if (obj && obj.website) batch.push(obj);

      if (batch.length >= BATCH_SIZE) {
        totalUpdated += await bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey);
        batch = [];
      }
    }

    if (batch.length > 0) {
      totalUpdated += await bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey);
    }

    // Update log after success
    await pool.query(
      `UPDATE activity_logs
       SET total_records = ?, valid_records = ?, duplicate_records = ?, status = 'completed', completed_at = NOW(), event_type = 'inserted'
       WHERE id = ?`,
      [rowCount, totalUpdated, rowCount - totalUpdated, logId]
    );

    res.json({
      success: true,
      message: `${totalUpdated} ${tableName} updated successfully`,
      log_id: logId
    });

  } catch (err) {
    console.error(`❌ Update ${tableName} Error:`, err);
    if (logId) {
      await pool.query(
        `UPDATE activity_logs SET status = 'failed', error_message = ?, completed_at = NOW(), event_type = 'failed' WHERE id = ?`,
        [err.message, logId]
      );
    }
    res.status(500).json({ success: false, message: err.message });
  }
}

// ------------------- DATE UTILITY ------------------- //
function parseDate(value) {
  if (!value) return null;
  value = value.trim();

  // --- Way 1: Already in MySQL format YYYY-MM-DD ---
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;

  // --- Way 2: Try common formats with smart DD/MM vs MM/DD guess ---
  const parts = value.split(/[\/\-\.]/);
  if (parts.length === 3) {
    let [part1, part2, part3] = parts.map(p => parseInt(p, 10));
    if ([part1, part2, part3].some(isNaN)) return null;

    let day, month, year;

    // Assume year is 4 digits
    if (part3 > 31) {
      year = part3;
      // If first part > 12, treat as DD/MM
      if (part1 > 12) {
        day = part1;
        month = part2;
      } else {
        month = part1;
        day = part2;
      }
    } else {
      // If year is at start
      year = part1;
      month = part2;
      day = part3;
    }

    // Pad month/day
    month = String(month).padStart(2, "0");
    day = String(day).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  // --- Way 3: Fallback Date constructor ---
  const dateObj = new Date(value);
  if (!isNaN(dateObj.getTime())) {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
    const dd = String(dateObj.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  return null;
}

// ------------------- CONTACT UPDATE ------------------- //

// const updateContacts = (req, res) => {
//    updateCSV(req, res, "contacts", async (row) => {
//     const r = normalizeHeaders(row);

//     let companyName = r.companyname;
//     if (!companyName && r.website) {
//       const [company] = await pool.query(
//         "SELECT company_name FROM companies WHERE website = ? LIMIT 1",
//         [r.website]
//       );
//       companyName = company?.[0]?.company_name || null;
//     }
   
//     const obj = {
//       website: row.Website,
//       email_address: row["E-mail Address"] || null,
//       domain: row.Domain || null,
//       email_status: row["Email Status"] || null,
//       last_verified: parseDate(row["Last Verified"]),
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
//       updated_date: parseDate(row["Updated Date"]),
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
//       company_id: row["Company ID"] || null,
//       company_name: row["Company Name"] || null
//     };

//     // ❌ DO NOT set row_hash for updates to prevent duplicate error
//     // obj.row_hash = computeRowHash(obj);

//     return obj;
//   }, bulkIndexContacts);
// };

const updateContacts = (req, res) => {
  updateCSV(req, res, "contacts", async row => {
    const r = normalizeHeaders(row);

    // Auto-fetch company_name if not provided
    let companyName = r.companyname;
    if (!companyName && r.website) {
      const [company] = await pool.query(
        "SELECT company_name FROM companies WHERE website = ? LIMIT 1",
        [r.website]
      );
      companyName = company?.[0]?.company_name || null;
    }

    const obj = {
      website: r.website || null,
      company_name: companyName || null,
      email_address: r.emailaddress || null,
      domain: r.domain || null,
      email_status: r.emailstatus || null,
      last_verified: parseDate(r.lastverified),
      full_name: r.fullname || null,
      first_name: r.firstname || null,
      middle_name: r.middlename?.trim() || null,
      last_name: r.lastname || null,
      job_title: r.jobtitle || null,
      direct_dial: r.directdial || null,
      linkedin_url: r.linkedinurl || null,
      city: r.city || null,
      country: r.country || null,
      state: r.state || null,
      zip_code: r.zipcode || null,
      linkedin_connections: r.linkedinconnections ? parseInt(r.linkedinconnections, 10) : null,
      gender: r.gender || null,
      experience: r.experience || null,
      updated_date: parseDate(r.updateddate),
      years_in_current_role: r.yearsincurrentrole ? parseInt(r.yearsincurrentrole, 10) : null,
      previous_role_1: r.previousrole1 || null,
      previous_company_1: r.previouscompany1 || null,
      previous_role_2: r.previousrole2 || null,
      previous_company_2: r.previouscompany2 || null,
      previous_role_3: r.previousrole3 || null,
      previous_company_3: r.previouscompany3 || null,
      previous_role_4: r.previousrole4 || null,
      previous_company_4: r.previouscompany4 || null,
      previous_role_5: r.previousrole5 || null,
      previous_company_5: r.previouscompany5 || null,
      company_id: r.companyid || null
    };
    // ❌ For updates, do NOT set row_hash
    return obj;
  }, bulkIndexContacts);
};


// ------------------- COMPANY UPDATE ------------------- //

// const updateCompanies = (req, res) => {
//   updateCSV(req, res, "companies", row => {
//     const obj = {
//       website: row.Website,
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
//     obj.row_hash = computeRowHash(obj);
//     return obj;
//   }, bulkIndexCompanies);
// };

const updateCompanies = (req, res) => {
  updateCSV(req, res, "companies", row => {
    const r = normalizeHeaders(row);

    if (!r.website) {
      throw new Error(`Website is required for row: ${JSON.stringify(row)}`);
    }

    const obj = {
      website: r.website,
      company_name: r.companyname || null,
      sub_industry: r.subindustry || null,
      industry: r.industry || null,
      founded_year: r.foundedyear ? parseInt(r.foundedyear, 10) : null,
      company_city: r.companycity || null,
      company_state: r.companystate || null,
      company_postal_code: r.companypostalcode || null,
      company_country: r.companycountry || null,
      company_linkedin_url: r.companylinkedinurl || null,
      twitter_url: r.twitterurl || null,
      facebook_url: r.facebookurl || null,
      locations_details: r.locationdetails || null,
      sic_codes: r.siccodes || null,
      naics: r.naics || null,
      hq: r.hq || null,
      associated_websites: r.associatedwebsites || null,
      associated_names: r.associatednames || null,
      technology_spent: r.technologyspent || null,
      web_technology_spent: r.webtechnologyspent || null,
      tech_stack: r.techstack || null,
      ownership_type: r.ownershiptype || null,
      last_updated: parseDate(r.lastupdated),
      product_based: r.productbased || null,
      industry_served: r.industryserved || null,
      specialization: r.specialization || null,
      linkedin_employees: r.linkedinemployees?.trim() || null,
      actual_employee_size: r.actualemployeesize?.trim() || null, 
    }; 
    return obj;
  }, bulkIndexCompanies);
};


module.exports = {
  uploadContacts,
  uploadCompanies,
  getUploadProgress,
  getStats,
  downloadUpload,
  listUploads,
  getGrowthPerformance,
  getIndustryDistribution,
  getUserUploadSummary,
  updateContacts,
  updateCompanies
};