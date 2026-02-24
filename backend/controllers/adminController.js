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
const { json } = require("sequelize");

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

  // Ensure timestamps are included
  const now = new Date();
  batch.forEach(row => {
    if (!row.created_at) row.created_at = now;
    if (!row.updated_at) row.updated_at = now;
  });

  const cols = Object.keys(batch[0]);
  const placeholders = "(" + cols.map(() => "?").join(",") + ")";

  // Robustly extract values in column order
  const values = batch.flatMap(obj => cols.map(c => obj[c]));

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
        (user_id, file_name, file_type, upload_type, action_type, status, started_at, file_path, related_type, event_type, created_at)
       VALUES (?, ?, ?, ?, ?, 'processing', NOW(), ?, 'upload', 'uploaded', NOW())`,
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
        (user_id, file_name, file_path, file_type, upload_type, action_type, status, started_at, completed_at, related_type, event_type, created_at)
       VALUES (?, ?, ?, ?, ?, 'download', 'completed', NOW(), NOW(), 'upload', 'downloaded', NOW())`,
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

  const websites = batch.map(row => row.website).filter(Boolean);
  if (!websites.length) return 0;

  const [existingRows] = await pool.query(
    `SELECT website FROM ${tableName} WHERE website IN (?)`,
    [websites]
  );
  const existingWebsites = new Set(existingRows.map(r => r.website));

  const rowsToUpdate = batch.filter(r => existingWebsites.has(r.website));
  if (!rowsToUpdate.length) return 0;

  const columns = Object.keys(rowsToUpdate[0]).filter(c => c !== "website");

  const params = [];
  const cases = columns.map(col => {
    let sql = `\`${col}\` = CASE \`website\``;
    for (const row of rowsToUpdate) {
      sql += " WHEN ? THEN ?";
      params.push(row.website, row[col]);   // raw value
    }
    sql += ` ELSE \`${col}\` END`;
    return sql;
  });

  const inPlaceholders = rowsToUpdate.map(() => "?").join(", ");
  const updateSql = `
    UPDATE ${tableName}
    SET ${cases.join(", ")}
    WHERE website IN (${inPlaceholders})
  `;

  params.push(...rowsToUpdate.map(r => r.website));

  const [result] = await pool.query(updateSql, params);

  if (redisKey) {
    await redisClient.incrby(redisKey, result.affectedRows);
  }

  // ---- Bulk update Elasticsearch safely ---- //
  const limit = pLimit(ES_CONCURRENCY);
  const tasks = [];
  for (let i = 0; i < rowsToUpdate.length; i += ES_CHUNK_SIZE) {
    const chunk = rowsToUpdate.slice(i, i + ES_CHUNK_SIZE);
    tasks.push(limit(() => safeBulkIndex(tableName, chunk, bulkIndexFn)));
  }
  await Promise.all(tasks);

  return result.affectedRows;
}
async function bulkUpdateContactsBatch(batch, bulkIndexFn, redisKey, matchColumns) {
  if (!batch.length) return 0;

  // fallback safety
  if (!Array.isArray(matchColumns) || !matchColumns.length) {
    matchColumns = ["email_address"];
  }

  // if only id is used, separate simple path
  const onlyId = matchColumns.length === 1 && matchColumns[0] === "id";

  // 1) build keys for JS side
  const makeKeyFromRow = row => {
    if (onlyId) {
      return row.id ? String(row.id) : null;
    }
    return matchColumns.map(col => (row[col] ?? "")).join("|");
  };

  const keyValues = batch
    .map(row => ({ row, key: makeKeyFromRow(row) }))
    .filter(r => r.key); // drop rows with no key

  if (!keyValues.length) return 0;

  const keys = keyValues.map(k => k.key);

  // 2) build SQL expression for the same key
  let keyExpr;
  if (onlyId) {
    keyExpr = "`id`";
  } else {
    const parts = matchColumns.map(col => `COALESCE(\`${col}\`, '')`);
    keyExpr = `CONCAT_WS('|', ${parts.join(", ")})`;
  }

  // 3) find existing rows
  const [existingRows] = await pool.query(
    `SELECT ${keyExpr} AS k FROM contacts WHERE ${keyExpr} IN (?)`,
    [keys]
  );

  const existingKeySet = new Set(existingRows.map(r => r.k));

  const rowsToUpdate = keyValues
    .filter(({ key }) => existingKeySet.has(key))
    .map(({ row }) => row);

  if (!rowsToUpdate.length) return 0;

  // 4) columns to update (exclude match columns + exclude id)
  const columns = Object.keys(rowsToUpdate[0]).filter(
    c => !matchColumns.includes(c) && c !== "id"
  );

  if (!columns.length) return 0;

  const params = [];
  const cases = columns.map(col => {
    let sql = `\`${col}\` = CASE ${keyExpr}`;
    for (const row of rowsToUpdate) {
      const key = makeKeyFromRow(row);
      sql += " WHEN ? THEN ?";
      params.push(key, row[col]);
    }
    sql += ` ELSE \`${col}\` END`;
    return sql;
  });

  const inPlaceholders = rowsToUpdate.map(() => "?").join(", ");
  const updateSql = `
    UPDATE contacts
    SET ${cases.join(", ")}
    WHERE ${keyExpr} IN (${inPlaceholders})
  `;

  // keys in the same order
  params.push(...rowsToUpdate.map(r => makeKeyFromRow(r)));

  const [result] = await pool.query(updateSql, params);

  if (redisKey) {
    await redisClient.incrby(redisKey, result.affectedRows);
  }

  // ---- Bulk update Elasticsearch for updated contacts ---- //
  const limit = pLimit(ES_CONCURRENCY);
  const tasks = [];
  for (let i = 0; i < rowsToUpdate.length; i += ES_CHUNK_SIZE) {
    const chunk = rowsToUpdate.slice(i, i + ES_CHUNK_SIZE);
    tasks.push(limit(() => safeBulkIndexContactsByKey(chunk, matchColumns)));
  }
  await Promise.all(tasks);

  return result.affectedRows;
}
async function safeBulkIndexContactsByKey(dataChunk, matchColumns) {
  try {
    if (!dataChunk.length) return;

    let keyExpr;
    const onlyId = matchColumns.length === 1 && matchColumns[0] === "id";

    if (onlyId) {
      keyExpr = "`id`";
    } else {
      const parts = matchColumns.map(col => `COALESCE(\`${col}\`, '')`);
      keyExpr = `CONCAT_WS('|', ${parts.join(", ")})`;
    }

    const makeKeyFromRow = row => {
      if (onlyId) return row.id ? String(row.id) : null;
      return matchColumns.map(col => (row[col] ?? "")).join("|");
    };

    const keys = dataChunk.map(r => makeKeyFromRow(r)).filter(Boolean);

    const [rows] = await pool.query(
      `SELECT * FROM contacts WHERE ${keyExpr} IN (?)`,
      [keys]
    );
    if (!rows.length) return;

    await bulkIndexContacts(rows);
  } catch (err) {
    console.error("⚠️ Elasticsearch bulk index failed for contacts:", err.message);
  }
}

// Defensive wrapper for Elasticsearch bulk operations
async function safeBulkIndex(tableName, dataChunk, bulkIndexFn) {
  try {
    const websites = dataChunk.map(r => r.website).filter(Boolean);
    if (!websites.length) return;

    // 🔹 Fetch full rows (with id) from DB
    const [rows] = await pool.query(
      `SELECT * FROM ${tableName} WHERE website IN (?)`,
      [websites]
    );
    if (!rows.length) return;

    await bulkIndexFn(rows);   // these have id, so bulkIndex* works
  } catch (err) {
    console.error("⚠️ Elasticsearch bulk index failed for chunk:", err.message);
  }
}

// ------------------- CSV UPDATE WITH LOGGING ------------------- //
async function updateCSV(req, res, tableName, parseRowFn, bulkIndexFn, matchColumns) {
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
        (user_id, file_name, file_type, upload_type, action_type, status, started_at, file_path, related_type, event_type, created_at)
       VALUES (?, ?, ?, ?, 'update', 'processing', NOW(), ?, 'upload', 'uploaded', NOW())`,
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
        if (tableName === "contacts") {
          totalUpdated += await bulkUpdateContactsBatch(batch, bulkIndexFn, redisKey, matchColumns);
        } else {
          // companies: keep old behavior (match by website)
          totalUpdated += await bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey);
        }
        batch = [];
      }
    }

    if (batch.length > 0) {
      if (tableName === "contacts") {
        totalUpdated += await bulkUpdateContactsBatch(batch, bulkIndexFn, redisKey, matchColumns);
      } else {
        // companies: keep old behavior (match by website)
        totalUpdated += await bulkUpdateBatch(tableName, batch, bulkIndexFn, redisKey);
      }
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

const updateContacts = (req, res) => {
  let matchColumns = [];
  try {
    if (req.body.match_columns) {
      matchColumns = match.isArray(req.body.match_columns)
        ? req.body.match_columns : json.parse(req.body.match_columns);
    }
  } catch (e) {
    matchColumns = []
  }
  // ✅ normalize & whitelist columns
  const allowedCols = new Set([
    "id",
    "website",
    "email_address",
    "domain",
    "full_name",
    "linkedin_url",
    "direct_dial",
    "company_name",
  ]);
  matchColumns = (matchColumns || [])
    .map(c => c.trim().toLowerCase())
    .filter(c => allowedCols.has(c));
  const only = (name) => matchColumns.length === 1 && matchColumns[0] === name;
  if (only("website") || only("domain") || only("company_name")) {
    return res.status(400).json({
      success: false,
      message: "Invalid match columns for contacts. Please include email, id, linkedin_url or full_name + company/website/domain."
    });
  }
  updateCSV(req, res, "contacts", async row => {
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
      id: r.id ? parseInt(r.id, 10) : null,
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
    return obj;
  }, bulkIndexContacts,
    matchColumns);
};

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