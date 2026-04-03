// controllers/searchController.js
const pool = require("../config/dbPool");
const redisClient = require("../config/redis");
const { logSearchAction } = require("../utils/logHelper");
const allowedRoles = ["user", "admin", "superadmin"];
const {
  esClient,
  upload,
  detectColumnsFuzzy,
  extractDataFromFile,
  buildESQuery,
} = require("../utils/uploadSearchHelper");
const fs = require("fs");
const {
  buildPeopleFilters,
  buildCompanyFilters,
} = require("../utils/filterBuilder");

// Cache TTL in seconds
const CACHE_TTL = 60;

// Allowed sort maps to avoid SQL injection
const PEOPLE_SORT_MAP = {
  name: "c.full_name",
  linkedin_connections: "c.linkedin_connections",
  updatedAt: "c.updatedAt",
  country: "c.country",
  job_title: "c.job_title",
  id: "c.id",
};

const COMPANY_SORT_MAP = {
  company_name: "co.company_name",
  linkedin_employees: "co.linkedin_employees",
  employee_size: "co.actual_employee_size",
  founded_year: "co.founded_year",
  number_of_locations: "co.number_of_locations",
  company_country: "co.company_country",
  updatedAt: "co.updatedAt",
  id: "co.id",
};

function pickSort(sortBy, sortOrder, map, defaultKey = "id") {
  const key = sortBy && map[sortBy] ? map[sortBy] : map[defaultKey] || map.id;
  const order =
    String(sortOrder || "DESC").toUpperCase() === "ASC" ? "ASC" : "DESC";
  return { key, order };
}

function buildCacheKey(prefix, query, pagination) {
  // Be mindful to use stable ordering; stringify is OK for most cases
  const keyObj = {
    q: query.q || null,
    filters: query,
    pagination,
  };
  return `${prefix}:${Buffer.from(JSON.stringify(keyObj)).toString("base64")}`;
}

exports.searchPeople = async (req, res) => {
  try {
    const query = req.query || {};
    // Pagination params
    const limit = Math.min(100, Math.max(1, Number(query.limit || 25)));
    const page = Math.max(1, Number(query.page || 1));
    const cursor = query.cursor ? Number(query.cursor) : null;
    const useCursor = cursor !== null && !Number.isNaN(cursor);
    const { key: sortKey, order: sortOrder } = pickSort(
      query.sortBy,
      query.sortOrder,
      PEOPLE_SORT_MAP,
      "name",
    );

    // Build cache key
    const userId = req.user?.id || null;
    const cacheSensitive =
      query.include_export_name ||
      query.exclude_export_name ||
      query.include_export_id ||
      query.exclude_export_id;
    const keyedQuery = cacheSensitive ? { ...query, __user: userId } : query;
    const cacheKey = buildCacheKey("peopleSearch", keyedQuery, {
      useCursor,
      cursor,
      page,
      limit,
      sortKey,
      sortOrder,
    });
    // Try Redis cache
    try {
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        return res.json({ success: true, cached: true, ...parsed });
      }
    } catch (err) {
      // Logging only; proceed to DB if Redis fails
      console.warn("Redis get error (people):", err.message);
    }

    const operatorParam = (query.operator || "AND").toUpperCase() === "OR" ? "OR" : "AND";
    const { where, params } = buildPeopleFilters(query, true, userId, operatorParam);

    // Base FROM and JOIN
    const baseFrom = `FROM contacts c LEFT JOIN companies co ON c.company_id = co.id ${where}`;

    // Cursor-based pagination:
    let rows,
      total = 0;
    if (useCursor) {
      // Cursor pagination uses id comparison. Respect sortOrder direction:
      const comparator = sortOrder === "ASC" ? ">" : "<";
      // Add cursor condition
      const cursorWhere = where
        ? `${where} AND c.id ${comparator} ?`
        : `WHERE c.id ${comparator} ?`;
      const cursorParams = [...params, cursor];

      const selectSql = `
          SELECT   
            c.id, c.full_name,c.email_address, c.job_title,c.company_name,
            c.linkedin_url,c.city, c.state, c.country,c.website,c.domain,c.direct_dial
          FROM contacts c
          LEFT JOIN companies co ON c.company_id = co.id
          ${cursorWhere}
          ORDER BY ${sortKey} ${sortOrder}
          LIMIT ?
        `;

      const [rowsRes] = await pool.query(selectSql, [...cursorParams, limit]);
      rows = rowsRes || [];

      // For cursor-based, we don't compute total (expensive) — return hasMore indicator
      const hasMore = rows.length === limit;
      const nextCursor = hasMore ? rows[rows.length - 1].id : null;

      const response = {
        page: null,
        limit,
        total: null,
        totalPages: null,
        data: rows,
        hasMore,
        nextCursor,
      };
      // ✅ Log user search
      if (req.user) {
        const filtersUsed = Object.keys(query)
          .filter((k) => query[k])
          .map((k) => `${k}=${query[k]}`)
          .join(", ");

        await logSearchAction({
          user_id: req.user.id,
          name: req.user.name,
          user_type: allowedRoles.includes(req.user.role)
            ? req.user.role
            : "user",
          action: "SearchPeople",
          description: `Searched people with filters: ${filtersUsed || "none"}`,
        });
      }
      // Cache response
      try {
        await redisClient.setex(cacheKey, CACHE_TTL, JSON.stringify(response));
      } catch (err) {
        console.warn("Redis set error (people):", err.message);
      }

      return res.json({ success: true, cached: false, ...response });
    } else {
      // OFFSET pagination: compute total + return page
      const countSql = `SELECT COUNT(*) AS total ${baseFrom}`;
      const [countRows] = await pool.query(countSql, params);
      total = countRows[0]?.total || 0;

      const offset = (page - 1) * limit;
      const selectSql = `
          SELECT
            c.id, c.full_name,c.email_address, c.job_title,c.company_name,
            c.linkedin_url,c.city, c.state, c.country,c.website,c.domain,c.direct_dial
          FROM contacts c
          LEFT JOIN companies co ON c.company_id = co.id
          ${where}
          ORDER BY ${sortKey} ${sortOrder}
          LIMIT ? OFFSET ?
        `;

      const [rowsRes] = await pool.query(selectSql, [...params, limit, offset]);
      rows = rowsRes || [];

      const response = {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data: rows,
      };

      // Cache response
      try {
        await redisClient.setex(cacheKey, CACHE_TTL, JSON.stringify(response));
      } catch (err) {
        console.warn("Redis set error (people):", err.message);
      }

      return res.json({ success: true, cached: false, ...response });
    }
  } catch (err) {
    console.error("searchPeople error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.searchCompanies = async (req, res) => {
  try {
    const query = req.query || {};
    const limit = Math.min(100, Math.max(1, Number(query.limit || 25)));
    const page = Math.max(1, Number(query.page || 1));
    const cursor = query.cursor ? Number(query.cursor) : null;
    const useCursor = cursor !== null && !Number.isNaN(cursor);
    const { key: sortKey, order: sortOrder } = pickSort(
      query.sortBy,
      query.sortOrder,
      COMPANY_SORT_MAP,
      "company_name",
    );

    // make cache sensitive to per-user export filters just like people search
    const userId = req.user?.id || null;
    const cacheSensitive =
      query.include_export_name ||
      query.exclude_export_name ||
      query.include_export_id ||
      query.exclude_export_id;
    const keyedQuery = cacheSensitive ? { ...query, __user: userId } : query;
    const cacheKey = buildCacheKey("companySearch", keyedQuery, {
      useCursor,
      cursor,
      page,
      limit,
      sortKey,
      sortOrder,
    });

    // Try cache
    try {
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        return res.json({ success: true, cached: true, ...parsed });
      }
    } catch (err) {
      console.warn("Redis get error (company):", err.message);
    }

    const operatorParam = (query.operator || "AND").toUpperCase() === "OR" ? "OR" : "AND";
    console.log("DEBUG: Incoming Query include_company_name:", query.include_company_name);
    const { where, params } = buildCompanyFilters(query, true, userId, operatorParam);
    console.log("SQL GENERATED:", where, params);
    const baseFrom = `FROM companies co ${where}`;

    if (useCursor) {
      const comparator = sortOrder === "ASC" ? ">" : "<";
      const cursorWhere = where
        ? `${where} AND co.id ${comparator} ?`
        : `WHERE co.id ${comparator} ?`;
      const cursorParams = [...params, cursor];

      const selectSql = `
          SELECT
            co.id, co.website, co.company_name, co.industry, co.sub_industry,
            co.sic_codes, co.company_state, co.company_country,
            co.company_linkedin_url, co.twitter_url, co.facebook_url
          FROM companies co
          ${cursorWhere}
          ORDER BY ${sortKey} ${sortOrder}
          LIMIT ?
        `;

      const [rowsRes] = await pool.query(selectSql, [...cursorParams, limit]);
      const rows = rowsRes || [];
      const hasMore = rows.length === limit;
      const nextCursor = hasMore ? rows[rows.length - 1].id : null;

      const response = {
        page: null,
        limit,
        total: null,
        totalPages: null,
        data: rows,
        hasMore,
        nextCursor,
      };

      if (req.user) {
        const filtersUsed = Object.keys(query)
          .filter((k) => query[k])
          .map((k) => `${k}=${query[k]}`)
          .join(", ");

        await logSearchAction({
          user_id: req.user.id,
          name: req.user.name,
          user_type: allowedRoles.includes(req.user.role)
            ? req.user.role
            : "user",
          action: "SearchCompanies",
          description: `Searched companies with filters: ${filtersUsed || "none"}`,
        });
      }

      try {
        await redisClient.setex(cacheKey, CACHE_TTL, JSON.stringify(response));
      } catch (err) {
        console.warn("Redis set error (company):", err.message);
      }

      return res.json({ success: true, cached: false, ...response });
    } else {
      const countSql = `SELECT COUNT(*) AS total ${baseFrom}`;
      const [countRows] = await pool.query(countSql, params);
      const total = countRows[0]?.total || 0;

      const offset = (page - 1) * limit;
      const selectSql = `
          SELECT
            co.id, co.website, co.company_name, co.industry, co.sub_industry,
            co.company_city, co.company_state, co.company_country,
            co.company_linkedin_url, co.twitter_url, co.facebook_url
          FROM companies co
          ${where}
          ORDER BY ${sortKey} ${sortOrder}
          LIMIT ? OFFSET ?
        `;

      const [rowsRes] = await pool.query(selectSql, [...params, limit, offset]);
      const rows = rowsRes || [];

      const response = {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data: rows,
      };

      try {
        await redisClient.setex(cacheKey, CACHE_TTL, JSON.stringify(response));
      } catch (err) {
        console.warn("Redis set error (company):", err.message);
      }

      return res.json({ success: true, cached: false, ...response });
    }
  } catch (err) {
    console.error("searchCompanies error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.expandColumns = async (req, res) => {
  try {
    const { type, ids, columns } = req.query;

    // Validate type
    if (!["people", "companies"].includes(type)) {
      return res.status(400).json({ success: false, message: "Invalid type" });
    }

    // Validate IDs
    const idArr = Array.isArray(ids)
      ? ids.map(Number)
      : ids.split(",").map(Number);
    if (!idArr.length)
      return res
        .status(400)
        .json({ success: false, message: "No IDs provided" });

    // Column mapping: frontend column -> DB column with alias
    const PEOPLE_COLUMN_MAP = {
      gender: "c.gender",
      experience: "c.experience",
      email_status: "c.email_status",
      last_verified: "c.last_verified",
      first_name: "c.first_name",
      middle_name: "c.middle_name",
      last_name: "c.last_name",
      zip_code: "c.zip_code",
      linkedin_connections: "c.linkedin_connections",
      updated_date: "c.updated_date",
      years_in_current_role: "c.years_in_current_role",
      previous_role_1: "c.previous_role_1",
      previous_company_1: "c.previous_company_1",
      previous_role_2: "c.previous_role_2",
      previous_company_2: "c.previous_company_2",
      previous_role_3: "c.previous_role_3",
      previous_company_3: "c.previous_company_3",
      previous_role_4: "c.previous_role_4",
      previous_company_4: "c.previous_company_4",
      previous_role_5: "c.previous_role_5",
      previous_company_5: "c.previous_company_5",
    };

    const COMPANY_COLUMN_MAP = {
      locations_details: "co.locations_details",
      associated_websites: "co.associated_websites",
      associated_names: "co.associated_names",
      tech_stack: "co.tech_stack",
      founded_year: "co.founded_year",
      number_of_locations: "co.number_of_locations",
      about: "co.about",
      company_postal_code: "co.company_postal_code",
      sic_codes: "co.sic_codes",
      naics: "co.naics",
      hq: "co.hq",
      technology_spent: "co.technology_spent",
      web_technology_spent: "co.web_technology_spent",
      ownership_type: "co.ownership_type",
      last_updated: "co.last_updated",
      product_based: "co.product_based",
      industry_served: "co.industry_served",
      specialization: "co.specialization",
      linkedin_employees: "co.linkedin_employees",
      actual_employee_size: "co.actual_employee_size",
      company_name: "co.company_name",
      website: "co.website",
      company_city: "co.company_city",
      company_state: "co.company_state",
      company_country: "co.company_country",
      company_linkedin_url: "co.company_linkedin_url",
      twitter_url: "co.twitter_url",
      facebook_url: "co.facebook_url",
    };

    const columnMap =
      type === "people" ? PEOPLE_COLUMN_MAP : COMPANY_COLUMN_MAP;

    // Normalize requested columns to DB columns with alias
    const requestedColumns = (
      Array.isArray(columns) ? columns : columns.split(",")
    )
      .map((c) => c.trim())
      .map((c) => columnMap[c]) // map to DB alias
      .filter(Boolean); // remove invalid columns

    if (!requestedColumns.length) {
      return res
        .status(400)
        .json({ success: false, message: "No valid columns selected" });
    }

    // Build SQL
    const tableAlias = type === "people" ? "c" : "co";
    const idColumn = type === "people" ? "c.id" : "co.id";
    const fromClause =
      type === "people"
        ? "contacts c LEFT JOIN companies co ON c.company_id = co.id"
        : "companies co";

    const selectSql = `
      SELECT ${idColumn} AS id, ${requestedColumns.join(", ")}
      FROM ${fromClause}
      WHERE ${idColumn} IN (${idArr.map(() => "?").join(",")})
    `;

    const [rows] = await pool.query(selectSql, idArr);

    // Transform to map: id => columns
    const result = {};
    rows.forEach((row) => {
      const { id, ...rest } = row;
      result[id] = rest;
    });

    if (req.user) {
      await logSearchAction({
        user_id: req.user.id,
        name: req.user.name,
        user_type: allowedRoles.includes(req.user.role)
          ? req.user.role
          : "user",
        action: "ExpandColumns",
        description: `Expanded columns: ${columns} for ${type} IDs: ${ids}`,
      });
    }

    return res.json({ success: true, data: result });
  } catch (err) {
    console.error("expandColumns error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCompanySuggestions = async (req, res) => {
  try {
    const { field, term, limit = 10 } = req.query;

    if (!field || !term) {
      return res
        .status(400)
        .json({ success: false, message: "field and term are required" });
    }

    // 🔹 Map allowed fields to DB columns
    const FIELD_MAP = {
      company_name: "co.company_name",
      website: "co.website",
      hq: "co.hq",
      industry: "co.industry",
      sub_industry: "co.sub_industry",
      industry_served: "co.industry_served",
      specialization: "co.specialization",
      ownership_type: "co.ownership_type",
      sic_codes: "co.sic_codes",
      naics: "co.naics",
      product_based: "co.product_based",
      ownership_type: "co.ownership_type",
      company_country: "co.company_country",
      company_state: "co.company_state",
      company_city: "co.company_city",
      associated_names: "co.associated_names",
      associated_websites: "co.associated_websites",
    };

    const dbColumn = FIELD_MAP[field];
    if (!dbColumn) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid field for suggestion" });
    }

    // Normalize and sanitize inputs
    const cleanTerm = String(term).trim();
    if (!cleanTerm) {
      return res
        .status(400)
        .json({ success: false, message: "term cannot be empty" });
    }

    const safeLimit = Math.min(50, Math.max(1, Number(limit)));

    // 🔹 Build cache key for Redis
    const cacheKey = `companySuggest:${field}:${cleanTerm.toLowerCase()}`;

    // 🔹 Try Redis cache first
    try {
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        return res.json({
          success: true,
          cached: true,
          suggestions: JSON.parse(cached),
        });
      }
    } catch (err) {
      console.warn("Redis get error (suggest):", err.message);
    }

    // ------------------- SEARCH LOGIC -------------------

    let suggestions = [];

    // 🔹 Try Elasticsearch (if configured)
    try {
      if (esClient) {
        const esField = field; // assuming same mapping in ES
        const esIndex = "companies"; // your ES index name
        const esResult = await esClient.search({
          index: esIndex,
          body: {
            _source: [esField],
            query: {
              match_phrase_prefix: { [esField]: cleanTerm },
            },
            size: safeLimit,
          },
        });

        suggestions = Array.from(
          new Set(
            esResult.hits.hits
              .map((h) => h._source?.[esField])
              .filter(Boolean)
              .slice(0, safeLimit),
          ),
        );
      }
    } catch (esErr) {
      console.warn("Elasticsearch fallback error:", esErr.message);
    }

    // 🔹 Fallback to MySQL if ES not available or returned nothing
    if (!suggestions.length) {
      const sql = `
        SELECT DISTINCT ${dbColumn} AS value
        FROM companies co
        WHERE ${dbColumn} LIKE ?
        AND ${dbColumn} <> ''
        ORDER BY ${dbColumn} ASC
        LIMIT ?
      `;
      const [rows] = await pool.query(sql, [`${cleanTerm}%`, safeLimit]);
      suggestions = rows.map((r) => r.value).filter(Boolean);
    }

    // 🔹 Cache in Redis
    try {
      await redisClient.setex(cacheKey, CACHE_TTL, JSON.stringify(suggestions));
    } catch (err) {
      console.warn("Redis set error (suggest):", err.message);
    }

    // 🔹 Log user suggestion search
    if (req.user) {
      await logSearchAction({
        user_id: req.user.id,
        name: req.user.name,
        user_type: allowedRoles.includes(req.user.role)
          ? req.user.role
          : "user",
        action: "CompanySuggestion",
        description: `Fetched suggestions for ${field} with term '${cleanTerm}'`,
      });
    }

    return res.json({ success: true, cached: false, suggestions });
  } catch (err) {
    console.error("getCompanySuggestions error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPeopleSearchSuggestions = async (req, res) => {
  try {
    const { field, term, limit = 10 } = req.query;

    if (!field || !term) {
      return res
        .status(400)
        .json({ success: false, message: "field and term are required" });
    }

    // Map allowed fields
    const FIELD_MAP = {
      full_name: "p.full_name",
      job_title: "p.job_title",
      company_name: "p.company_name",
      email: "p.email",
      email_domain: "p.email_domain",
      country: "p.country",
      state: "p.state",
      city: "p.city",
      industry: "p.industry",
      department: "p.department",
      seniority: "p.seniority",
      company_name: "p.company_name",
    };

    const dbColumn = FIELD_MAP[field];
    if (!dbColumn) {
      return res.status(400).json({ success: false, message: "Invalid field" });
    }

    const cleanTerm = String(term).trim();
    const safeLimit = Math.min(50, Math.max(1, Number(limit)));

    const cacheKey = `peopleSuggest:${field}:${cleanTerm.toLowerCase()}`;

    // Try Redis
    const cached = await redisClient.get(cacheKey).catch(() => null);
    if (cached) {
      return res.json({
        success: true,
        cached: true,
        suggestions: JSON.parse(cached),
      });
    }

    let suggestions = [];

    // Try Elasticsearch
    try {
      const esRes = await esClient.search({
        index: "contacts",
        body: {
          _source: [field],
          query: {
            match_phrase_prefix: { [field]: cleanTerm },
          },
          size: safeLimit,
        },
      });

      suggestions = Array.from(
        new Set(esRes.hits.hits.map((h) => h._source?.[field]).filter(Boolean)),
      ).slice(0, safeLimit);
    } catch (err) {
      console.warn("ES suggest failed, fallback to MySQL:", err.message);
    }

    // Fallback MySQL
    if (!suggestions.length) {
      const [rows] = await pool.query(
        `
        SELECT DISTINCT ${dbColumn} AS value
        FROM contacts p
        WHERE ${dbColumn} LIKE ?
        AND ${dbColumn} <> ''
        ORDER BY ${dbColumn} ASC
        LIMIT ?
      `,
        [`${cleanTerm}%`, safeLimit],
      );
      suggestions = rows.map((r) => r.value);
    }

    await redisClient.setex(cacheKey, 60, JSON.stringify(suggestions));

    return res.json({ success: true, cached: false, suggestions });
  } catch (err) {
    console.error("getPeopleSuggestions error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.uploadFileMiddleware = upload.single("file");

exports.searchByUploadCompanies = async (req, res) => {
  try {
    const { page = 1 } = req.query;
    const perPage = 25;
    const from = (page - 1) * perPage;
    const index = "companies";

    if (!req.file)
      return res.status(400).json({ success: false, message: "File required" });

    const filePath = req.file.path;
    const rows = extractDataFromFile(filePath);
    fs.unlink(filePath, () => {});
    if (!rows.length)
      return res.status(400).json({ success: false, message: "File empty" });

    const headerKeys = Object.keys(rows[0]);
    const detected = detectColumnsFuzzy(headerKeys, "companies");
    if (!detected.length)
      return res.status(400).json({
        success: false,
        message: "No searchable columns detected for companies",
        headers: headerKeys,
      });

    const query = buildESQuery(detected, rows);
    const result = await esClient.search({
      index,
      from,
      size: perPage,
      query,
      track_total_hits: true,
      collapse: { field: "id" },
    });

    const totalHits = result.hits.total.value;
    const totalPages = Math.ceil(totalHits / perPage);
    const data = result.hits.hits.map((hit) => ({
      id: hit._id,
      score: hit._score,
      ...hit._source,
    }));

    res.json({
      success: true,
      detectedColumns: detected.map((d) => d.fileKey),
      total: totalHits,
      totalPages,
      page: +page,
      perPage,
      data,
    });
  } catch (err) {
    console.error("searchByUploadCompanies error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.searchByUploadPeople = async (req, res) => {
  try {
    const { page = 1 } = req.query;
    const perPage = 25;
    const from = (page - 1) * perPage;
    const index = "contacts";

    if (!req.file)
      return res.status(400).json({ success: false, message: "File required" });

    const filePath = req.file.path;
    const rows = extractDataFromFile(filePath);
    fs.unlink(filePath, () => {});
    if (!rows.length)
      return res.status(400).json({ success: false, message: "File empty" });

    const headerKeys = Object.keys(rows[0]);
    const detected = detectColumnsFuzzy(headerKeys, "people");
    if (!detected.length)
      return res.status(400).json({
        success: false,
        message: "No searchable columns detected for people",
        headers: headerKeys,
      });

    const query = buildESQuery(detected, rows);
    const result = await esClient.search({
      index,
      from,
      size: perPage,
      query,
      track_total_hits: true,
      collapse: { field: "id" },
    });

    const totalHits = result.hits.total.value;
    const totalPages = Math.ceil(totalHits / perPage);
    const data = result.hits.hits.map((hit) => ({
      id: hit._id,
      score: hit._score,
      ...hit._source,
    }));

    res.json({
      success: true,
      detectedColumns: detected.map((d) => d.fileKey),
      total: totalHits,
      totalPages,
      page: +page,
      perPage,
      data,
    });
  } catch (err) {
    console.error("searchByUploadPeople error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExportRequests = async (req, res) => {
  try {
    const userId = req.user.id; // logged in user
    const { include, exclude, type } = req.query; // type = "contacts" or "companies"

    let conditions = [`e.user_id = ?`];
    let params = [userId];

    // ✅ Filter by record type (people or companies)
    if (type) {
      conditions.push(`e.record_type = ?`);
      params.push(type);
    }

    if (include) {
      const list = include.split(",").map((s) => s.trim());
      conditions.push(`e.export_name IN (${list.map(() => "?").join(",")})`);
      params.push(...list);
    }

    if (exclude) {
      const list = exclude.split(",").map((s) => s.trim());
      conditions.push(
        `e.export_name NOT IN (${list.map(() => "?").join(",")})`,
      );
      params.push(...list);
    }

    const sql = `
      SELECT 
        e.id,
        e.export_name,
        e.record_type AS export_type,
        e.total_records,
        e.status,
        e.created_at
      FROM exports e
      WHERE ${conditions.join(" AND ")}
      ORDER BY e.created_at DESC
    `;

    const [rows] = await pool.query(sql, params);

    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error("getExportRequests error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.exportPeopleOptions = async (req, res) => {
  try {
    const userId = req.user.id;

    const sql = `
      SELECT DISTINCT c.full_name AS label, c.id AS value
      FROM contacts c
      JOIN export_items er ON er.record_id = c.id AND er.record_type='contacts'
      JOIN exports e ON e.id = er.export_id
      WHERE e.user_id = ?
      ORDER BY c.full_name 
      LIMIT 50
    `;

    const [rows] = await pool.query(sql, [userId]);
    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error("exportPeopleOptions error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.exportCompanyOptions = async (req, res) => {
  try {
    const userId = req.user.id;

    const sql = `
      SELECT DISTINCT co.company_name AS label, co.id AS value
      FROM companies co
      JOIN export_items er ON er.record_id = co.id AND er.record_type='companies'
      JOIN exports e ON e.id = er.export_id
      WHERE e.user_id = ?
      ORDER BY co.company_name 
      LIMIT 50
    `;

    const [rows] = await pool.query(sql, [userId]);
    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error("exportCompanyOptions error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
