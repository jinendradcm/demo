// controllers/searchController.js
  const pool = require("../config/dbPool");
  const redisClient = require("../config/redis");
  const { logSearchAction } = require("../utils/logHelper");
  const allowedRoles = ["user", "admin", "superadmin"];
const { esClient,upload,detectColumnsFuzzy,extractDataFromFile,buildESQuery,} = require("../utils/uploadSearchHelper");
const fs = require("fs");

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
    company_country: "co.company_country",
    updatedAt: "co.updatedAt",
    id: "co.id",
  };

  function pickSort(sortBy, sortOrder, map, defaultKey = "id") {
    const key = sortBy && map[sortBy] ? map[sortBy] : map[defaultKey] || map.id;
    const order = String(sortOrder || "DESC").toUpperCase() === "ASC" ? "ASC" : "DESC";
    return { key, order };
  }

  
  function addIncludeExcludeLike(column, includeRaw, excludeRaw, conditions, params) {
  const inc = parseMultiValues(includeRaw);
  const exc = parseMultiValues(excludeRaw);
  if (inc?.length) {
    conditions.push("(" + inc.map(() => `${column} LIKE ?`).join(" OR ") + ")");
    params.push(...inc.map(v => `%${v}%`));
  }
  if (exc?.length) {
    conditions.push("(" + exc.map(() => `${column} NOT LIKE ?`).join(" AND ") + ")");
    params.push(...exc.map(v => `%${v}%`));
  }
}

function addOrLikeMulti(column, raw, conditions, params) {
  const arr = parseMultiValues(raw);
  if (!arr || arr.length === 0) return;

  // (col LIKE ? OR col LIKE ? ...)
  const likes = arr.map(() => `${column} LIKE ?`).join(" OR ");
  conditions.push("(" + likes + ")");
  params.push(...arr.map(v => `%${v}%`));
}

function addOrLikeMultiAcrossColumns(columns, raw, conditions, params) {
  const terms = parseMultiValues(raw);
  if (!terms || terms.length === 0) return;

  const termGroups = terms.map(() =>
    "(" + columns.map(col => `${col} LIKE ?`).join(" OR ") + ")"
  );

  conditions.push("(" + termGroups.join(" OR ") + ")");
  terms.forEach(t => {
    params.push(...columns.map(() => `%${t}%`));
  });
}


function addIncludeExcludeLikeAcrossColumns(columns, includeRaw, excludeRaw, conditions, params) {
  const inc = parseMultiValues(includeRaw);
  const exc = parseMultiValues(excludeRaw);

  // include -> OR groups
  if (inc && inc.length) {
    const orGroups = inc.map(() =>
      "(" + columns.map(col => `${col} LIKE ?`).join(" OR ") + ")"
    );
    conditions.push("(" + orGroups.join(" OR ") + ")");
    inc.forEach(t => {
      params.push(...columns.map(() => `%${t}%`));
    });
  }

  // exclude -> AND of NOT groups
  if (exc && exc.length) {
    const notGroups = exc.map(() =>
      "NOT (" + columns.map(col => `${col} LIKE ?`).join(" OR ") + ")"
    );
    conditions.push(notGroups.join(" AND "));
    exc.forEach(t => {
      params.push(...columns.map(() => `%${t}%`));
    });
  }
}

  // Parse multi-value CSV param into array (trimmed). Returns null if no value.
  function parseMultiValues(val) {
    if (val === undefined || val === null) return null;
    if (Array.isArray(val)) return val.map(v => String(v).trim()).filter(Boolean);
    const s = String(val).trim();
    if (!s) return null;
    // split by comma but also allow pipe or semicolon? For now comma only
    if (s.includes(",")) return s.split(",").map(v => v.trim()).filter(Boolean);
    return [s];
  }

  // Helper: add IN condition for a given column and param value (comma-separated)
  function addInCondition(column, rawParam, conditions, params) {
    const arr = parseMultiValues(rawParam);
    if (!arr || !arr.length) return;
    // Build placeholders (?, ?, ?)
    const placeholders = arr.map(() => "?").join(",");
    conditions.push(`${column} IN (${placeholders})`);
    params.push(...arr);
  }

  // Helper to build OR LIKE across multiple columns
  function buildOrLike(fieldNames, value, conditions, params) {
    if (!value) return;
    const likes = fieldNames.map(fn => `${fn} LIKE ?`);
    conditions.push("(" + likes.join(" OR ") + ")");
    params.push(...Array(fieldNames.length).fill(`%${value}%`));
  }

  function placeholders(arr) {
   return arr.map(() => "?").join(",");
 }


  // Helper for bulk include/exclude (IN / NOT IN)
function addIncludeExclude(column, includeRaw, excludeRaw, conditions, params) {
  const includeArr = parseMultiValues(includeRaw);
  const excludeArr = parseMultiValues(excludeRaw);

  if (includeArr && includeArr.length) {
    const placeholders = includeArr.map(() => "?").join(",");
    conditions.push(`${column} IN (${placeholders})`);
    params.push(...includeArr);
  }

  if (excludeArr && excludeArr.length) {
    const placeholders = excludeArr.map(() => "?").join(",");
    conditions.push(`${column} NOT IN (${placeholders})`);
    params.push(...excludeArr);
  }
}


  /**
   * Build people filters (with IN support and MATCH() for q)
   */
  function buildPeopleFilters(query, useFulltext = true,userId = null) {
    const conditions = [];
    const params = [];
    const incExportNames = parseMultiValues(query.include_export_name);
  const excExportNames = parseMultiValues(query.exclude_export_name);
  const incExportIds   = parseMultiValues(query.include_export_id);
  const excExportIds   = parseMultiValues(query.exclude_export_id);
  

    // Multi-value support example: country=USA,India
     if (userId) {
    if (incExportNames && incExportNames.length) {
      conditions.push(`
        EXISTS (
          SELECT 1
          FROM export_items ei
          JOIN exports e ON e.id = ei.export_id
          WHERE ei.record_type = 'contacts'
            AND ei.record_id = c.id
            AND e.user_id = ?
            AND e.export_name IN (${placeholders(incExportNames)})
        )
      `);
      params.push(userId, ...incExportNames);
    }

        if (excExportNames && excExportNames.length) {
      conditions.push(`
        NOT EXISTS (
          SELECT 1
          FROM export_items ei
          JOIN exports e ON e.id = ei.export_id
          WHERE ei.record_type = 'contacts'
            AND ei.record_id = c.id
            AND e.user_id = ?
            AND e.export_name IN (${placeholders(excExportNames)})
        )
      `);
      params.push(userId, ...excExportNames);
    }
    if (incExportIds && incExportIds.length) {
      conditions.push(`
        EXISTS (
          SELECT 1
          FROM export_items ei
          JOIN exports e ON e.id = ei.export_id
          WHERE ei.record_type = 'contacts'
            AND ei.record_id = c.id
            AND e.user_id = ?
            AND e.id IN (${placeholders(incExportIds)})
        )
      `);
      params.push(userId, ...incExportIds);
    }
    if (excExportIds && excExportIds.length) {
      conditions.push(`
        NOT EXISTS (
          SELECT 1
          FROM export_items ei
          JOIN exports e ON e.id = ei.export_id
          WHERE ei.record_type = 'contacts'
            AND ei.record_id = c.id
            AND e.user_id = ?
            AND e.id IN (${placeholders(excExportIds)})
        )
      `);
      params.push(userId, ...excExportIds);
    }
  }
    // Global q: prefer fulltext MATCH on contact columns (requires fulltext)
    if (query.q && useFulltext) {
  const MATCH_CONTACTS = `
    MATCH(
      c.full_name, c.job_title, c.experience,
      c.previous_role_1, c.previous_role_2, c.previous_role_3, c.previous_role_4, c.previous_role_5,
      c.previous_company_1, c.previous_company_2, c.previous_company_3, c.previous_company_4, c.previous_company_5
    ) AGAINST(? IN BOOLEAN MODE)
  `;
      // MATCH across contact text columns (contacts fulltext index must exist)
       if (query.includeCompanyLike !== "false") {
   conditions.push(`( ${MATCH_CONTACTS} OR co.company_name LIKE ? )`);
   params.push(query.q, `%${query.q}%`);
 } else {
   conditions.push(MATCH_CONTACTS);
   params.push(query.q);
 }
    } else if (query.q && !useFulltext) {
      // fallback: use LIKE across columns (slow)
      const qlike = `%${query.q}%`;
      conditions.push("(" + [
        "c.full_name LIKE ?",
        "c.job_title LIKE ?",
        "c.experience LIKE ?",
        "c.previous_role_1 LIKE ?",
        "c.previous_company_1 LIKE ?",
        "c.company_name LIKE ?",
        "c.website LIKE ?" 
      ].join(" OR ") + ")");
      params.push(qlike, qlike, qlike, qlike, qlike, qlike,qlike);
    } 
     
addIncludeExclude("c.country", query.include_country, query.exclude_country, conditions, params);
addIncludeExclude("c.state", query.include_state, query.exclude_state, conditions, params);
addIncludeExclude("c.city", query.include_city, query.exclude_city, conditions, params);
addIncludeExclude("c.zip_code", query.include_zip_code, query.exclude_zip_code, conditions, params);
if (query.city) {
  addOrLikeMulti("c.city", query.city, conditions, params);
}
if (query.zip_code) {
  addOrLikeMulti("c.zip_code", query.zip_code, conditions, params);
}
addIncludeExcludeLike("c.company_name", query.include_company_name, query.exclude_company_name, conditions, params);
if (query.company_name) {
  addOrLikeMulti("c.company_name", query.company_name, conditions, params);
}
addIncludeExcludeLike("c.website", query.include_company_website, query.exclude_company_website, conditions, params);
if (query.website) {
  addOrLikeMulti("c.website", query.website, conditions, params);
}

    addIncludeExcludeLike("c.linkedin_url", query.include_linkedin_url, query.exclude_linkedin_url, conditions, params);
    // Professional
   addIncludeExcludeLike("c.job_title", query.include_job_title, query.exclude_job_title, conditions, params);
if (query.job_title) {
  addOrLikeMulti("c.job_title", query.job_title, conditions, params);
}
addIncludeExcludeLikeAcrossColumns(
  ["c.previous_company_1","c.previous_company_2","c.previous_company_3","c.previous_company_4","c.previous_company_5"],
  query.include_previous_company,
  query.exclude_previous_company,
  conditions,
  params
);
// plain filter with OR across columns
if (query.previous_company) {
  addOrLikeMultiAcrossColumns(
    ["c.previous_company_1","c.previous_company_2","c.previous_company_3","c.previous_company_4","c.previous_company_5"],
    query.previous_company,
    conditions,
    params
  );
}
addIncludeExcludeLikeAcrossColumns(
  ["c.previous_role_1","c.previous_role_2","c.previous_role_3","c.previous_role_4","c.previous_role_5"],
  query.include_previous_role,
  query.exclude_previous_role,
  conditions,
  params
);
if (query.previous_role) {
  addOrLikeMultiAcrossColumns(
    ["c.previous_role_1","c.previous_role_2","c.previous_role_3","c.previous_role_4","c.previous_role_5"],
    query.previous_role,
    conditions,
    params
  );  
}

addIncludeExcludeLike("c.company_name", query.include_company_name,      query.exclude_company_name,      conditions, params);
if (query.company_name) addOrLikeMulti("c.company_name", query.company_name, conditions, params);

addIncludeExcludeLike("c.website",      query.include_company_website,   query.exclude_company_website,   conditions, params);
if (query.website)      addOrLikeMulti("c.website",      query.website,      conditions, params);

    addIncludeExclude("co.industry", query.include_industry, query.exclude_industry, conditions, params);
    addIncludeExclude("co.company_country", query.include_company_country, query.exclude_company_country, conditions, params);

    // Simple LIKE/Range fields (keep your originals, but they now run regardless of q)
    if (query.full_name) { addOrLikeMulti("c.full_name", query.full_name, conditions, params);}
    if (query.linkedin_url !== undefined) {
  if (query.linkedin_url === "true" || query.linkedin_url === true) {
    conditions.push("c.linkedin_url IS NOT NULL AND c.linkedin_url <> ''");
  } else if (query.linkedin_url === "false" || query.linkedin_url === false) {
    conditions.push("(c.linkedin_url IS NULL OR c.linkedin_url = '')");
  } else {
    // support comma-separated OR matches
    addOrLikeMulti("c.linkedin_url", query.linkedin_url, conditions, params);
  }
}

    if (query.job_title) { conditions.push("c.job_title LIKE ?"); params.push(`%${query.job_title}%`); }
    if (query.experience) { conditions.push("c.experience LIKE ?"); params.push(`%${query.experience}%`); }
    if (query.years_in_current_role_min) { conditions.push("c.years_in_current_role >= ?"); params.push(Number(query.years_in_current_role_min)); }
    if (query.years_in_current_role_max) { conditions.push("c.years_in_current_role <= ?"); params.push(Number(query.years_in_current_role_max)); }
    if (query.linkedin_connections_min) { conditions.push("c.linkedin_connections >= ?"); params.push(Number(query.linkedin_connections_min)); }
    if (query.linkedin_connections_max) { conditions.push("c.linkedin_connections <= ?"); params.push(Number(query.linkedin_connections_max)); }

    if (query.company_id) addInCondition("c.company_id", query.company_id, conditions, params);

    // Also keep your non-include/exclude IN/LIKE helpers for country/state/city if you still send them.
    if (query.country) addInCondition("c.country", query.country, conditions, params);
    if (query.state) addInCondition("c.state", query.state, conditions, params);
    if (query.city) {
      const cities = parseMultiValues(query.city);
      if (cities && cities.length === 1) {
        conditions.push("c.city LIKE ?"); params.push(`%${cities[0]}%`);
      } else if (cities && cities.length > 1) {
        const likeConds = cities.map(() => "c.city LIKE ?").join(" OR ");
        conditions.push("(" + likeConds + ")"); params.push(...cities.map(c => `%${c}%`));
      }
    }
    if (query.zip_code) addInCondition("c.zip_code", query.zip_code, conditions, params);


    const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
    
    return { where, params };
  }

  /** Build company filters with multi-value support and MATCH() for q*/
  function buildCompanyFilters(query, useFulltext = true,userId=null) {
  const conditions = [];
  const params = [];

const incExportNames = parseMultiValues(query.include_export_name );
const excExportNames = parseMultiValues(query.exclude_export_name );
const incExportIds   = parseMultiValues(query.include_export_id);
const excExportIds   = parseMultiValues(query.exclude_export_id);

 if (userId) {
      if (incExportNames && incExportNames.length) {
        conditions.push(`
          EXISTS (
            SELECT 1
            FROM export_items ei
            JOIN exports e ON e.id = ei.export_id
            WHERE ei.record_type = 'companies'
              AND ei.record_id = co.id
              AND e.user_id = ?
              AND e.export_name IN (${placeholders(incExportNames)})
          )
        `);
        params.push(userId, ...incExportNames);
      }

      if (excExportNames && excExportNames.length) {
        conditions.push(`
          NOT EXISTS (
            SELECT 1
            FROM export_items ei
            JOIN exports e ON e.id = ei.export_id
            WHERE ei.record_type = 'companies'
              AND ei.record_id = co.id
              AND e.user_id = ?
              AND e.export_name IN (${placeholders(excExportNames)})
          )
        `);
        params.push(userId, ...excExportNames);
      }

      if (incExportIds && incExportIds.length) {
        conditions.push(`
          EXISTS (
            SELECT 1
            FROM export_items ei
            JOIN exports e ON e.id = ei.export_id
            WHERE ei.record_type = 'companies'
              AND ei.record_id = co.id
              AND e.user_id = ?
              AND e.id IN (${placeholders(incExportIds)})
          )
        `);
        params.push(userId, ...incExportIds);
      }

      if (excExportIds && excExportIds.length) {
        conditions.push(`
          NOT EXISTS (
            SELECT 1
            FROM export_items ei
            JOIN exports e ON e.id = ei.export_id
            WHERE ei.record_type = 'companies'
              AND ei.record_id = co.id
              AND e.user_id = ?
              AND e.id IN (${placeholders(excExportIds)})
          )
        `);
        params.push(userId, ...excExportIds);
      }
    }

    // --- Global q (fulltext if available) ---
    if (query.q && useFulltext) {
      conditions.push(`
        MATCH(
          co.company_name, co.industry, co.sub_industry,
          co.industry_served, co.specialization,
          co.associated_names, co.associated_websites,
          co.locations_details
        ) AGAINST(? IN BOOLEAN MODE)
      `);
      params.push(query.q);
    } else if (query.q && !useFulltext) {
      const qlike = `%${query.q}%`;
      conditions.push("(" + [
        "co.company_name LIKE ?",
        "co.industry LIKE ?",
        "co.sub_industry LIKE ?",
        "co.industry_served LIKE ?",
        "co.specialization LIKE ?",
        "co.associated_names LIKE ?",
        "co.associated_websites LIKE ?",
        "co.locations_details LIKE ?"
      ].join(" OR ") + ")");
      params.push(qlike, qlike, qlike, qlike, qlike, qlike, qlike, qlike);
    }

    // --- Include / Exclude (LIKE-based) : apply REGARDLESS of q ---
    addIncludeExcludeLike("co.company_name",        query.include_company_name,        query.exclude_company_name,        conditions, params);
    addIncludeExcludeLike("co.website",             query.include_website,             query.exclude_website,             conditions, params);
    addIncludeExcludeLike("co.sic_codes",           query.include_sic_codes,           query.exclude_sic_codes,           conditions, params);
    addIncludeExcludeLike("co.naics",               query.include_naics,               query.exclude_naics,               conditions, params);
    addIncludeExcludeLike("co.company_linkedin_url",query.include_company_linkedin_url,query.exclude_company_linkedin_url,conditions, params);
    addIncludeExcludeLike("co.associated_names",    query.include_associated_names,    query.exclude_associated_names,    conditions, params);
    addIncludeExcludeLike("co.associated_websites", query.include_associated_websites, query.exclude_associated_websites, conditions, params);

    // Add include/exclude LIKE support for these fields too
    addIncludeExcludeLike("co.hq",               query.include_hq,               query.exclude_hq,               conditions, params);
    addIncludeExcludeLike("co.ownership_type",   query.include_ownership_type,   query.exclude_ownership_type,   conditions, params);
    addIncludeExcludeLike("co.product_based",    query.include_product_based,    query.exclude_product_based,    conditions, params);

    // additional include/exclude fields
    addIncludeExcludeLike("co.industry",        query.include_industry,        query.exclude_industry,        conditions, params);
    addIncludeExcludeLike("co.sub_industry",    query.include_sub_industry,    query.exclude_sub_industry,    conditions, params);
    addIncludeExcludeLike("co.industry_served", query.include_industry_served, query.exclude_industry_served, conditions, params);
    addIncludeExcludeLike("co.specialization",  query.include_specialization,  query.exclude_specialization,  conditions, params);

    addIncludeExcludeLike("co.company_country", query.include_company_country, query.exclude_company_country, conditions, params);
    addIncludeExcludeLike("co.company_state",   query.include_company_state,   query.exclude_company_state,   conditions, params);
    addIncludeExcludeLike("co.company_city",    query.include_company_city,    query.exclude_company_city,    conditions, params);
    addIncludeExcludeLike("co.company_postal_code", query.include_company_postal_code, query.exclude_company_postal_code, conditions, params);

    // --- Plain OR-of-LIKE fields (multi values => OR) ---
    if (query.company_name) { addOrLikeMulti("co.company_name", query.company_name, conditions, params); }
    if (query.website)      { addOrLikeMulti("co.website",      query.website,      conditions, params); }
    if (query.hq)           { addOrLikeMulti("co.hq",           query.hq,           conditions, params); }

    // Industry & classification
    if (query.industry)        { addOrLikeMulti("co.industry",        query.industry,        conditions, params); }
    if (query.sub_industry)    { addOrLikeMulti("co.sub_industry",    query.sub_industry,    conditions, params); }
    if (query.industry_served) { addOrLikeMulti("co.industry_served", query.industry_served, conditions, params); }
    if (query.specialization)  { addOrLikeMulti("co.specialization",  query.specialization,  conditions, params); }
    if (query.sic_codes)       { addOrLikeMulti("co.sic_codes",       query.sic_codes,       conditions, params); }
    if (query.naics)           { addOrLikeMulti("co.naics",           query.naics,           conditions, params); }

    // Size & scale
    if (query.linkedin_employees_min) { conditions.push("co.linkedin_employees >= ?");     params.push(Number(query.linkedin_employees_min)); }
    if (query.linkedin_employees_max) { conditions.push("co.linkedin_employees <= ?");     params.push(Number(query.linkedin_employees_max)); }
    if (query.employee_size_min)      { conditions.push("co.actual_employee_size >= ?");   params.push(Number(query.employee_size_min)); }
    if (query.employee_size_max)      { conditions.push("co.actual_employee_size <= ?");   params.push(Number(query.employee_size_max)); }

    if (query.ownership_type)  { addOrLikeMulti("co.ownership_type",  query.ownership_type,  conditions, params); }
    if (query.product_based)   { addOrLikeMulti("co.product_based",   query.product_based,   conditions, params); }
    if (query.founded_year_min){ conditions.push("co.founded_year >= ?"); params.push(Number(query.founded_year_min)); }
    if (query.founded_year_max){ conditions.push("co.founded_year <= ?"); params.push(Number(query.founded_year_max)); }

    // Geography (all become OR-of-LIKE across multiple values)
    if (query.company_country)    { addOrLikeMulti("co.company_country",    query.company_country,    conditions, params); }
    if (query.company_state)      { addOrLikeMulti("co.company_state",      query.company_state,      conditions, params); }
    if (query.company_city)       { addOrLikeMulti("co.company_city",       query.company_city,       conditions, params); }
    if (query.company_postal_code){ addOrLikeMulti("co.company_postal_code",query.company_postal_code,conditions, params); }
    if (query.locations_details)  { addOrLikeMulti("co.locations_details",  query.locations_details,  conditions, params); }

    // Social / associated (presence or LIKE)
    if (query.company_linkedin_url !== undefined) {
      if (query.company_linkedin_url === "true" || query.company_linkedin_url === true) {
        conditions.push("co.company_linkedin_url IS NOT NULL AND co.company_linkedin_url <> ''");
      } else if (query.company_linkedin_url === "false" || query.company_linkedin_url === false) {
        conditions.push("(co.company_linkedin_url IS NULL OR co.company_linkedin_url = '')");
      } else {
        addOrLikeMulti("co.company_linkedin_url", query.company_linkedin_url, conditions, params);
      }
    }
    if (query.associated_names)    { addOrLikeMulti("co.associated_names",    query.associated_names,    conditions, params); }
    if (query.associated_websites) { addOrLikeMulti("co.associated_websites", query.associated_websites, conditions, params); }

    const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
    return { where, params };
  }


  /**
   * Build cache key for a search
   */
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
      const { key: sortKey, order: sortOrder } = pickSort(query.sortBy, query.sortOrder, PEOPLE_SORT_MAP, "name");

      // Build cache key
      const userId = req.user?.id || null;
      const cacheSensitive = (
   query.include_export_name || query.exclude_export_name ||
   query.include_export_id   || query.exclude_export_id
 );
 const keyedQuery = cacheSensitive ? { ...query, __user: userId } : query;
 const cacheKey = buildCacheKey("peopleSearch", keyedQuery, { useCursor, cursor, page, limit, sortKey, sortOrder });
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

      // Build filters - we'll attempt fulltext; if not available DB will error (ensure fulltext exists)
      
      const { where, params } = buildPeopleFilters(query, true, userId);

      // Base FROM and JOIN
      const baseFrom = `FROM contacts c LEFT JOIN companies co ON c.company_id = co.id ${where}`;

      // Cursor-based pagination:
      let rows, total = 0;
      if (useCursor) {
        // Cursor pagination uses id comparison. Respect sortOrder direction:
        const comparator = sortOrder === "ASC" ? ">" : "<";
        // Add cursor condition
        const cursorWhere = where ? `${where} AND c.id ${comparator} ?` : `WHERE c.id ${comparator} ?`;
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

        const response = { page: null, limit, total: null, totalPages: null, data: rows, hasMore, nextCursor };
        // ✅ Log user search
  if (req.user) {
    const filtersUsed = Object.keys(query)
      .filter(k => query[k])
      .map(k => `${k}=${query[k]}`)
      .join(", ");
    
    await logSearchAction({
    user_id: req.user.id,
    name: req.user.name,
    user_type: allowedRoles.includes(req.user.role) ? req.user.role : "user",
    action: "SearchPeople",
    description: `Searched people with filters: ${filtersUsed || "none"}`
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
      const { key: sortKey, order: sortOrder } = pickSort(query.sortBy, query.sortOrder, COMPANY_SORT_MAP, "company_name");

      // make cache sensitive to per-user export filters just like people search
      const userId = req.user?.id || null;
      const cacheSensitive = (
        query.include_export_name || query.exclude_export_name ||
        query.include_export_id   || query.exclude_export_id
      );
      const keyedQuery = cacheSensitive ? { ...query, __user: userId } : query;
      const cacheKey = buildCacheKey("companySearch", keyedQuery, { useCursor, cursor, page, limit, sortKey, sortOrder });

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

      const { where, params } = buildCompanyFilters(query, true, userId);
      const baseFrom = `FROM companies co ${where}`;

      if (useCursor) {
        const comparator = sortOrder === "ASC" ? ">" : "<";
        const cursorWhere = where ? `${where} AND co.id ${comparator} ?` : `WHERE co.id ${comparator} ?`;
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

        const response = { page: null, limit, total: null, totalPages: null, data: rows, hasMore, nextCursor };

        if (req.user) {
          const filtersUsed = Object.keys(query)
            .filter(k => query[k])
            .map(k => `${k}=${query[k]}`)
            .join(", ");
          
          await logSearchAction({
            user_id: req.user.id,
            name: req.user.name,
            user_type: allowedRoles.includes(req.user.role) ? req.user.role : "user",
            action: "SearchCompanies",
            description: `Searched companies with filters: ${filtersUsed || "none"}`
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
    const idArr = Array.isArray(ids) ? ids.map(Number) : ids.split(",").map(Number);
    if (!idArr.length) return res.status(400).json({ success: false, message: "No IDs provided" });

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
      previous_company_5: "c.previous_company_5"
    };

    const COMPANY_COLUMN_MAP = {
      locations_details: "co.locations_details",
      associated_websites: "co.associated_websites",
      associated_names: "co.associated_names",
      tech_stack: "co.tech_stack",
      founded_year: "co.founded_year",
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

    const columnMap = type === "people" ? PEOPLE_COLUMN_MAP : COMPANY_COLUMN_MAP;

    // Normalize requested columns to DB columns with alias
    const requestedColumns = (Array.isArray(columns) ? columns : columns.split(","))
      .map(c => c.trim())
      .map(c => columnMap[c])          // map to DB alias
      .filter(Boolean);                // remove invalid columns

    if (!requestedColumns.length) {
      return res.status(400).json({ success: false, message: "No valid columns selected" });
    }

    // Build SQL
    const tableAlias = type === "people" ? "c" : "co";
    const idColumn = type === "people" ? "c.id" : "co.id";
    const fromClause = type === "people"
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
    rows.forEach(row => {
      const { id, ...rest } = row;
      result[id] = rest;
    });

    if (req.user) {
      await logSearchAction({
        user_id: req.user.id,
        name: req.user.name,
        user_type: allowedRoles.includes(req.user.role) ? req.user.role : "user",
        action: "ExpandColumns",
        description: `Expanded columns: ${columns} for ${type} IDs: ${ids}`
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
      return res.status(400).json({ success: false, message: "field and term are required" });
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
      return res.status(400).json({ success: false, message: "Invalid field for suggestion" });
    }

    // Normalize and sanitize inputs
    const cleanTerm = String(term).trim();
    if (!cleanTerm) {
      return res.status(400).json({ success: false, message: "term cannot be empty" });
    }

    const safeLimit = Math.min(50, Math.max(1, Number(limit)));

    // 🔹 Build cache key for Redis
    const cacheKey = `companySuggest:${field}:${cleanTerm.toLowerCase()}`;

    // 🔹 Try Redis cache first
    try {
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        return res.json({ success: true, cached: true, suggestions: JSON.parse(cached) });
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
              .slice(0, safeLimit)
          )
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
        user_type: allowedRoles.includes(req.user.role) ? req.user.role : "user",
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
      return res.status(400).json({ success: false, message: "field and term are required" });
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
      company_name:"p.company_name",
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
      return res.json({ success: true, cached: true, suggestions: JSON.parse(cached) });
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
        new Set(esRes.hits.hits.map((h) => h._source?.[field]).filter(Boolean))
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
        [`${cleanTerm}%`, safeLimit]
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
      const list = include.split(",").map(s => s.trim());
      conditions.push(`e.export_name IN (${list.map(() => "?").join(",")})`);
      params.push(...list);
    }

    if (exclude) {
      const list = exclude.split(",").map(s => s.trim());
      conditions.push(`e.export_name NOT IN (${list.map(() => "?").join(",")})`);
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