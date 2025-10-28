  // controllers/searchController.js
  const pool = require("../config/dbPool");
  const redisClient = require("../config/redis");
  const { logSearchAction } = require("../utils/logHelper");
  const allowedRoles = ["user", "admin", "superadmin"];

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
  function buildPeopleFilters(query, useFulltext = true) {
    const conditions = [];
    const params = [];

    // Multi-value support example: country=USA,India
    // Global q: prefer fulltext MATCH on contact columns (requires fulltext)
    if (query.q && useFulltext) {
      // MATCH across contact text columns (contacts fulltext index must exist)
      conditions.push(
        `MATCH(c.full_name, c.job_title, c.experience, c.previous_role_1, c.previous_role_2, c.previous_role_3, c.previous_role_4, c.previous_role_5, c.previous_company_1, c.previous_company_2, c.previous_company_3, c.previous_company_4, c.previous_company_5) AGAINST(? IN BOOLEAN MODE)`
      );
      params.push(query.q);
      // Also include company_name LIKE fallback to capture company matches
      if (query.includeCompanyLike !== "false") { // optional flag to disable
        conditions.push("co.company_name LIKE ?");
        params.push(`%${query.q}%`);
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
        "co.company_name LIKE ?"
      ].join(" OR ") + ")");
      params.push(qlike, qlike, qlike, qlike, qlike, qlike);
    } else {

    addIncludeExclude("c.country", query.include_country, query.exclude_country, conditions, params);
    addIncludeExclude("c.state", query.include_state, query.exclude_state, conditions, params);
    addIncludeExclude("c.city", query.include_city, query.exclude_city, conditions, params);
    addIncludeExclude("c.job_title", query.include_job_title, query.exclude_job_title, conditions, params);
    addIncludeExclude("co.industry", query.include_industry, query.exclude_industry, conditions, params);
    addIncludeExclude("co.company_country", query.include_company_country, query.exclude_company_country, conditions, params);

      // People info
      if (query.full_name) {
        conditions.push("c.full_name LIKE ?");
        params.push(`%${query.full_name}%`);
      }

      // linkedin_url: allow boolean presence or url partial
      if (query.linkedin_url !== undefined) {
        if (query.linkedin_url === "true" || query.linkedin_url === true) {
          conditions.push("c.linkedin_url IS NOT NULL AND c.linkedin_url <> ''");
        } else if (query.linkedin_url === "false" || query.linkedin_url === false) {
          conditions.push("(c.linkedin_url IS NULL OR c.linkedin_url = '')");
        } else {
          conditions.push("c.linkedin_url LIKE ?");
          params.push(`%${query.linkedin_url}%`);
        }
      }

      // Professional Info
      if (query.job_title) {
        conditions.push("c.job_title LIKE ?");
        params.push(`%${query.job_title}%`);
      }

      if (query.experience) {
        conditions.push("c.experience LIKE ?");
        params.push(`%${query.experience}%`);
      }
      if (query.years_in_current_role_min) {
        conditions.push("c.years_in_current_role >= ?");
        params.push(Number(query.years_in_current_role_min));
      }
      if (query.years_in_current_role_max) {
        conditions.push("c.years_in_current_role <= ?");
        params.push(Number(query.years_in_current_role_max));
      }
      if (query.linkedin_connections_min) {
        conditions.push("c.linkedin_connections >= ?");
        params.push(Number(query.linkedin_connections_min));
      }
      if (query.linkedin_connections_max) {
        conditions.push("c.linkedin_connections <= ?");
        params.push(Number(query.linkedin_connections_max));
      }

      // Employment history (or across previous_company_* and previous_role_*)
      if (query.previous_company) {
        buildOrLike(
          ["c.previous_company_1", "c.previous_company_2", "c.previous_company_3", "c.previous_company_4", "c.previous_company_5"],
          query.previous_company,
          conditions,
          params
        );
      }
      if (query.previous_role) {
        buildOrLike(
          ["c.previous_role_1", "c.previous_role_2", "c.previous_role_3", "c.previous_role_4", "c.previous_role_5"],
          query.previous_role,
          conditions,
          params
        );
      }

      if (query.company_id) {
        // company_id may be multi-value too
        addInCondition("c.company_id", query.company_id, conditions, params);
      }

      // Location
      if (query.country) addInCondition("c.country", query.country, conditions, params);
      if (query.state) addInCondition("c.state", query.state, conditions, params);
      if (query.city) {
        // city multi-value supported
        const cities = parseMultiValues(query.city);
        if (cities && cities.length === 1) {
          conditions.push("c.city LIKE ?");
          params.push(`%${cities[0]}%`);
        } else if (cities && cities.length > 1) {
          // use OR of LIKEs for multiple cities
          const likeConds = cities.map(() => "c.city LIKE ?").join(" OR ");
          conditions.push("(" + likeConds + ")");
          params.push(...cities.map(c => `%${c}%`));
        }
      }
      if (query.zip_code) addInCondition("c.zip_code", query.zip_code, conditions, params);

      // Company-level
      if (query.company_industry) addInCondition("co.industry", query.company_industry, conditions, params);
      if (query.company_country) addInCondition("co.company_country", query.company_country, conditions, params);
      if (query.employee_size_min) {
        conditions.push("co.actual_employee_size >= ?");
        params.push(Number(query.employee_size_min));
      }
      if (query.ownership_type) addInCondition("co.ownership_type", query.ownership_type, conditions, params);
    }

    const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
    return { where, params };
  }

  /**
   * Build company filters with multi-value support and MATCH() for q
   */
  function buildCompanyFilters(query, useFulltext = true) {
    const conditions = [];
    const params = [];

    if (query.q && useFulltext) {
      conditions.push(`MATCH(co.company_name, co.industry, co.sub_industry, co.industry_served, co.specialization, co.associated_names, co.associated_websites, co.locations_details) AGAINST(? IN BOOLEAN MODE)`);
      params.push(query.q);
    } else if (query.q && !useFulltext) {
      const qlike = `%${query.q}%`;
      conditions.push("(" + [
        "co.company_name LIKE ?",
        "co.industry LIKE ?",
        "co.sub_industry LIKE ?",
        "co.industry_served LIKE ?",
        "co.specialization LIKE ?",
        "co.associated_names LIKE ?"
      ].join(" OR ") + ")");
      params.push(qlike, qlike, qlike, qlike, qlike, qlike);
    } else {
      addIncludeExclude("co.company_name", query.include_company_name, query.exclude_company_name, conditions, params);
addIncludeExclude("co.website", query.include_website, query.exclude_website, conditions, params);
addIncludeExclude("co.sic_codes", query.include_sic_codes, query.exclude_sic_codes, conditions, params);
addIncludeExclude("co.naics", query.include_naics, query.exclude_naics, conditions, params);
addIncludeExclude("co.company_linkedin_url", query.include_company_linkedin_url, query.exclude_company_linkedin_url, conditions, params);
addIncludeExclude("co.associated_names", query.include_associated_names, query.exclude_associated_names, conditions, params);
addIncludeExclude("co.associated_websites", query.include_associated_websites, query.exclude_associated_websites, conditions, params);
      // Basic Info
      if (query.company_name) {
        const vals = parseMultiValues(query.company_name);
        if (vals && vals.length === 1) {
          conditions.push("co.company_name LIKE ?");
          params.push(`%${vals[0]}%`);
        } else if (vals && vals.length > 1) {
          // OR of LIKEs
          const likeConds = vals.map(() => "co.company_name LIKE ?").join(" OR ");
          conditions.push("(" + likeConds + ")");
          params.push(...vals.map(v => `%${v}%`));
        }
      }
      // if (query.company_website) addInCondition("co.website", query.website, conditions, params);
      if (query.website) {
  const websites = parseMultiValues(query.website); // handles comma separated input
  if (websites && websites.length === 1) {
    conditions.push("co.website LIKE ?");
    params.push(`%${websites[0]}%`);
  } else if (websites && websites.length > 1) {
    const likeConds = websites.map(() => "co.website LIKE ?").join(" OR ");
    conditions.push("(" + likeConds + ")");
    params.push(...websites.map(w => `%${w}%`));
  }
}

      if (query.hq) {
        conditions.push("co.hq LIKE ?");
        params.push(`%${query.hq}%`);
      }

      // Industry & classification
     if (query.industry) {
  const industries = parseMultiValues(query.industry);
  if (industries && industries.length === 1) {
    conditions.push("co.industry LIKE ?");
    params.push(`%${industries[0]}%`);
  } else if (industries && industries.length > 1) {
    const likeConds = industries.map(() => "co.industry LIKE ?").join(" OR ");
    conditions.push("(" + likeConds + ")");
    params.push(...industries.map(i => `%${i}%`));
  }
}

      if (query.sub_industry) {
  const subIndustries = parseMultiValues(query.sub_industry);
  if (subIndustries && subIndustries.length === 1) {
    conditions.push("co.sub_industry LIKE ?");
    params.push(`%${subIndustries[0]}%`);
  } else if (subIndustries && subIndustries.length > 1) {
    const likeConds = subIndustries.map(() => "co.sub_industry LIKE ?").join(" OR ");
    conditions.push("(" + likeConds + ")");
    params.push(...subIndustries.map(i => `%${i}%`));
  }
}

      if (query.industry_served) addInCondition("co.industry_served", query.industry_served, conditions, params);
      if (query.specialization) addInCondition("co.specialization", query.specialization, conditions, params);
      if (query.sic_codes) addInCondition("co.sic_codes", query.sic_codes, conditions, params);
      if (query.naics) addInCondition("co.naics", query.naics, conditions, params);

      // Size & scale
      if (query.linkedin_employees_min) {
        conditions.push("co.linkedin_employees >= ?");
        params.push(Number(query.linkedin_employees_min));
      }
      if (query.linkedin_employees_max) {
        conditions.push("co.linkedin_employees <= ?");
        params.push(Number(query.linkedin_employees_max));
      }
      if (query.employee_size_min) {
        conditions.push("co.actual_employee_size >= ?");
        params.push(Number(query.employee_size_min));
      }
      if (query.employee_size_max) {
        conditions.push("co.actual_employee_size <= ?");
        params.push(Number(query.employee_size_max));
      }

      // Company type & ownership
      if (query.ownership_type) addInCondition("co.ownership_type", query.ownership_type, conditions, params);
      if (query.product_based) {
        conditions.push("co.product_based LIKE ?");
        params.push(`%${query.product_based}%`);
      }
      if (query.founded_year_min) {
        conditions.push("co.founded_year >= ?");
        params.push(Number(query.founded_year_min));
      }
      if (query.founded_year_max) {
        conditions.push("co.founded_year <= ?");
        params.push(Number(query.founded_year_max));
      }

      // Geography
// Countries
if (query.company_country) {
  const countries = parseMultiValues(query.company_country);
  if (countries.length === 1) {
    conditions.push("co.company_country LIKE ?");
    params.push(`%${countries[0]}%`);
  } else if (countries.length > 1) {
    const likeConds = countries.map(() => "co.company_country LIKE ?").join(" OR ");
    conditions.push("(" + likeConds + ")");
    params.push(...countries.map(c => `%${c}%`));
  }
}

// States
if (query.company_state) {
  const states = parseMultiValues(query.company_state);
  if (states.length === 1) {
    conditions.push("co.company_state LIKE ?");
    params.push(`%${states[0]}%`);
  } else if (states.length > 1) {
    const likeConds = states.map(() => "co.company_state LIKE ?").join(" OR ");
    conditions.push("(" + likeConds + ")");
    params.push(...states.map(s => `%${s}%`));
  }
}

// Cities
if (query.company_city) {
  const cities = parseMultiValues(query.company_city);
  if (cities.length === 1) {
    conditions.push("co.company_city LIKE ?");
    params.push(`%${cities[0]}%`);
  } else if (cities.length > 1) {
    const likeConds = cities.map(() => "co.company_city LIKE ?").join(" OR ");
    conditions.push("(" + likeConds + ")");
    params.push(...cities.map(c => `%${c}%`));
  }
}

// Postal codes
if (query.company_postal_code) {
  const zips = parseMultiValues(query.company_postal_code);
  if (zips.length === 1) {
    conditions.push("co.company_postal_code LIKE ?");
    params.push(`%${zips[0]}%`);
  } else if (zips.length > 1) {
    const likeConds = zips.map(() => "co.company_postal_code LIKE ?").join(" OR ");
    conditions.push("(" + likeConds + ")");
    params.push(...zips.map(z => `%${z}%`));
  }
}

      if (query.locations_details) {
        conditions.push("co.locations_details LIKE ?");
        params.push(`%${query.locations_details}%`);
      }

      // Social / associated
      if (query.company_linkedin_url !== undefined) {
        if (query.company_linkedin_url === "true" || query.company_linkedin_url === true) {
          conditions.push("co.company_linkedin_url IS NOT NULL AND co.company_linkedin_url <> ''");
        } else if (query.company_linkedin_url === "false" || query.company_linkedin_url === false) {
          conditions.push("(co.company_linkedin_url IS NULL OR co.company_linkedin_url = '')");
        } else {
          conditions.push("co.company_linkedin_url LIKE ?");
          params.push(`%${query.company_linkedin_url}%`);
        }
      }
      if (query.associated_names) {
        conditions.push("co.associated_names LIKE ?");
        params.push(`%${query.associated_names}%`);
      }
      if (query.associated_websites) {
        conditions.push("co.associated_websites LIKE ?");
        params.push(`%${query.associated_websites}%`);
      }
    }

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

  /**
   * Main people search with:
   * - multi-value IN
   * - cursor-based pagination (cursor param uses c.id)
   * - offset pagination fallback
   * - Redis caching
   */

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
      const cacheKey = buildCacheKey("peopleSearch", query, { useCursor, cursor, page, limit, sortKey, sortOrder });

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
      const { where, params } = buildPeopleFilters(query, true);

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
          await redisClient.set(cacheKey, JSON.stringify(response), { EX: CACHE_TTL });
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
          await redisClient.set(cacheKey, JSON.stringify(response), { EX: CACHE_TTL });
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

  /**
   * Main company search with:
   * - multi-value IN support
   * - cursor-based pagination (cursor param uses co.id)
   * - offset pagination fallback
   * - Redis caching
   */
  exports.searchCompanies = async (req, res) => {
    try {
      const query = req.query || {};
      const limit = Math.min(100, Math.max(1, Number(query.limit || 25)));
      const page = Math.max(1, Number(query.page || 1));
      const cursor = query.cursor ? Number(query.cursor) : null;
      const useCursor = cursor !== null && !Number.isNaN(cursor);
      const { key: sortKey, order: sortOrder } = pickSort(query.sortBy, query.sortOrder, COMPANY_SORT_MAP, "company_name");

      const cacheKey = buildCacheKey("companySearch", query, { useCursor, cursor, page, limit, sortKey, sortOrder });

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

      const { where, params } = buildCompanyFilters(query, true);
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
          await redisClient.set(cacheKey, JSON.stringify(response), { EX: CACHE_TTL });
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
          await redisClient.set(cacheKey, JSON.stringify(response), { EX: CACHE_TTL });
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
    const { field, term } = req.query;

    if (!field || !term) {
      return res.status(400).json({ success: false, message: "field and term are required" });
    }

    // 🔹 Map frontend field to DB column
    const FIELD_MAP = {
      company_name: "co.company_name",
      website: "co.website",
      sic_code: "co.sic_code",
      nic_code: "co.nic_code",
      industry: "co.industry",
      sub_industry: "co.sub_industry",
      industry_served: "co.industry_served",
      specialization: "co.specialization",
      ownership_type: "co.ownership_type",
      product_based: "co.product_based"
    };

    const column = FIELD_MAP[field];
    if (!column) {
      return res.status(400).json({ success: false, message: `Invalid field: ${field}` });
    }

    const likeTerm = `%${term}%`;

    // ✅ Cache key (optional)
    const cacheKey = `suggest:company:${field}:${term.toLowerCase()}`;
    const cached = await redisClient.get(cacheKey);
    if (cached) return res.json(JSON.parse(cached));

    const sql = `
      SELECT DISTINCT ${column} AS suggestion
      FROM companies co
      WHERE ${column} LIKE ?
      AND ${column} IS NOT NULL
      AND ${column} <> ''
      ORDER BY ${column} ASC
      LIMIT 15
    `;

    const [rows] = await pool.query(sql, [likeTerm]);
    const suggestions = rows.map(r => r.suggestion).filter(Boolean);

    // ✅ Cache result for 30 seconds
    await redisClient.setEx(cacheKey, 30, JSON.stringify({ success: true, field, term, suggestions }));

    res.json({ success: true, field, term, suggestions });
  } catch (err) {
    console.error("getCompanySuggestions error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// controllers/searchController.js
exports.getPeopleSearchSuggestions = async (req, res) => {
  try {
    const { type = "people", field, term } = req.query;

    if (!term || !field) {
      return res.status(400).json({ success: false, message: "field and term are required" });
    }

    const likeTerm = `%${term}%`;
    let sql = "";
    let params = [likeTerm];

    // Map frontend field names to database columns
    const PEOPLE_FIELD_MAP = {
      full_name: "c.full_name",
      previous_role: [
        "c.previous_role_1",
        "c.previous_role_2",
        "c.previous_role_3",
        "c.previous_role_4",
        "c.previous_role_5",
      ],
      previous_company: [
        "c.previous_company_1",
        "c.previous_company_2",
        "c.previous_company_3",
        "c.previous_company_4",
        "c.previous_company_5",
      ],
      company_name: "co.company_name",
      website: "co.website"

    };

    const COMPANY_FIELD_MAP = {
      company_name: "co.company_name",
      website: "co.website",
      job_title: "c.job_title"
    };

    // pick correct mapping
    const fieldMap = type === "people" ? PEOPLE_FIELD_MAP : COMPANY_FIELD_MAP;
    const columns = fieldMap[field];

    if (!columns) {
      return res.status(400).json({ success: false, message: "Invalid field for this type" });
    }

    // Handle multiple columns (previous_role_1-5, etc.)
    if (Array.isArray(columns)) {
      const likeConditions = columns.map(c => `${c} LIKE ?`).join(" OR ");
      sql = `
        SELECT DISTINCT TRIM(
          CASE
            WHEN ${columns.map(c => `${c} LIKE ?`).join(" THEN ${c} ELSE `") + "`"} END
        ) AS suggestion
        FROM contacts c
        LEFT JOIN companies co ON c.company_id = co.id
        WHERE ${likeConditions}
        AND ${columns.map(c => `${c} IS NOT NULL AND ${c} <> ''`).join(" OR ")}
        LIMIT 10
      `;
      // duplicate params for LIKE conditions
      params = Array(columns.length).fill(likeTerm);
    } else {
      sql = `
        SELECT DISTINCT ${columns} AS suggestion
        FROM ${type === "people" ? "contacts c LEFT JOIN companies co ON c.company_id = co.id" : "companies co"}
        WHERE ${columns} LIKE ?
        AND ${columns} IS NOT NULL AND ${columns} <> ''
        ORDER BY ${columns} ASC
        LIMIT 10
      `;
    }

    const [rows] = await pool.query(sql, params);
    const suggestions = rows.map(r => r.suggestion).filter(Boolean);

    return res.json({ success: true, field, term, suggestions });
  } catch (err) {
    console.error("getSearchSuggestions error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};





// // controllers/searchController.js
// const pool = require("../config/dbPool");
// const redisClient = require("../config/redis");

// // Cache TTL in seconds
// const CACHE_TTL = 60;

// // Allowed sort maps
// const PEOPLE_SORT_MAP = {
//   name: "c.full_name",
//   linkedin_connections: "c.linkedin_connections",
//   updatedAt: "c.updatedAt",
//   country: "c.country",
//   job_title: "c.job_title",
//   id: "c.id",
// };

// const COMPANY_SORT_MAP = {
//   company_name: "co.company_name",
//   linkedin_employees: "co.linkedin_employees",
//   employee_size: "co.actual_employee_size",
//   founded_year: "co.founded_year",
//   company_country: "co.company_country",
//   updatedAt: "co.updatedAt",
//   id: "co.id",
// };

// function pickSort(sortBy, sortOrder, map, defaultKey = "id") {
//   const key = sortBy && map[sortBy] ? map[sortBy] : map[defaultKey] || map.id;
//   const order = String(sortOrder || "DESC").toUpperCase() === "ASC" ? "ASC" : "DESC";
//   return { key, order };
// }

// function parseMultiValues(val) {
//   if (val === undefined || val === null) return null;
//   if (Array.isArray(val)) return val.map(v => String(v).trim()).filter(Boolean);
//   const s = String(val).trim();
//   if (!s) return null;
//   if (s.includes(",")) return s.split(",").map(v => v.trim()).filter(Boolean);
//   return [s];
// }

// function addInCondition(column, rawParam, conditions, params) {
//   const arr = parseMultiValues(rawParam);
//   if (!arr || !arr.length) return;
//   const placeholders = arr.map(() => "?").join(",");
//   conditions.push(`${column} IN (${placeholders})`);
//   params.push(...arr);
// }

// function buildOrLike(fieldNames, value, conditions, params) {
//   if (!value) return;
//   const likes = fieldNames.map(fn => `${fn} LIKE ?`);
//   conditions.push("(" + likes.join(" OR ") + ")");
//   params.push(...Array(fieldNames.length).fill(`%${value}%`));
// }

// /* -------------------- PEOPLE FILTERS -------------------- */
// function buildPeopleFilters(query, useFulltext = true) {
//   const conditions = [];
//   const params = [];

//   if (query.q && useFulltext) {
//     conditions.push(
//       `MATCH(c.full_name, c.job_title, c.experience, c.previous_role_1, c.previous_role_2, c.previous_role_3, c.previous_role_4, c.previous_role_5, c.previous_company_1, c.previous_company_2, c.previous_company_3, c.previous_company_4, c.previous_company_5) AGAINST(? IN BOOLEAN MODE)`
//     );
//     params.push(query.q);
//     if (query.includeCompanyLike !== "false") {
//       conditions.push("co.company_name LIKE ?");
//       params.push(`%${query.q}%`);
//     }
//   } else if (query.q && !useFulltext) {
//     const qlike = `%${query.q}%`;
//     conditions.push("(" + [
//       "c.full_name LIKE ?",
//       "c.job_title LIKE ?",
//       "c.experience LIKE ?",
//       "c.previous_role_1 LIKE ?",
//       "c.previous_company_1 LIKE ?",
//       "co.company_name LIKE ?"
//     ].join(" OR ") + ")");
//     params.push(qlike, qlike, qlike, qlike, qlike, qlike);
//   }

//   if (query.full_name) {
//     conditions.push("c.full_name LIKE ?");
//     params.push(`%${query.full_name}%`);
//   }

//   if (query.linkedin_url !== undefined) {
//     if (query.linkedin_url === "true" || query.linkedin_url === true) {
//       conditions.push("c.linkedin_url IS NOT NULL AND c.linkedin_url <> ''");
//     } else if (query.linkedin_url === "false" || query.linkedin_url === false) {
//       conditions.push("(c.linkedin_url IS NULL OR c.linkedin_url = '')");
//     } else {
//       conditions.push("c.linkedin_url LIKE ?");
//       params.push(`%${query.linkedin_url}%`);
//     }
//   }

//   if (query.job_title) {
//     conditions.push("c.job_title LIKE ?");
//     params.push(`%${query.job_title}%`);
//   }
//   if (query.experience) {
//     conditions.push("c.experience LIKE ?");
//     params.push(`%${query.experience}%`);
//   }
//   if (query.years_in_current_role_min) {
//     conditions.push("c.years_in_current_role >= ?");
//     params.push(Number(query.years_in_current_role_min));
//   }
//   if (query.years_in_current_role_max) {
//     conditions.push("c.years_in_current_role <= ?");
//     params.push(Number(query.years_in_current_role_max));
//   }
//   if (query.linkedin_connections_min) {
//     conditions.push("c.linkedin_connections >= ?");
//     params.push(Number(query.linkedin_connections_min));
//   }
//   if (query.linkedin_connections_max) {
//     conditions.push("c.linkedin_connections <= ?");
//     params.push(Number(query.linkedin_connections_max));
//   }

//   if (query.previous_company) {
//     buildOrLike(
//       ["c.previous_company_1", "c.previous_company_2", "c.previous_company_3", "c.previous_company_4", "c.previous_company_5"],
//       query.previous_company, conditions, params
//     );
//   }
//   if (query.previous_role) {
//     buildOrLike(
//       ["c.previous_role_1", "c.previous_role_2", "c.previous_role_3", "c.previous_role_4", "c.previous_role_5"],
//       query.previous_role, conditions, params
//     );
//   }

//   if (query.company_id) addInCondition("c.company_id", query.company_id, conditions, params);
//   if (query.country) addInCondition("c.country", query.country, conditions, params);
//   if (query.state) addInCondition("c.state", query.state, conditions, params);

//   if (query.city) {
//     const cities = parseMultiValues(query.city);
//     if (cities && cities.length === 1) {
//       conditions.push("c.city LIKE ?");
//       params.push(`%${cities[0]}%`);
//     } else if (cities && cities.length > 1) {
//       const likeConds = cities.map(() => "c.city LIKE ?").join(" OR ");
//       conditions.push("(" + likeConds + ")");
//       params.push(...cities.map(c => `%${c}%`));
//     }
//   }

//   if (query.zip_code) addInCondition("c.zip_code", query.zip_code, conditions, params);
//   if (query.company_industry) addInCondition("co.industry", query.company_industry, conditions, params);
//   if (query.company_country) addInCondition("co.company_country", query.company_country, conditions, params);

//   const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
//   return { where, params };
// }

// /* -------------------- COMPANY FILTERS -------------------- */
// function buildCompanyFilters(query, useFulltext = true) {
//   const conditions = [];
//   const params = [];

//   if (query.q && useFulltext) {
//     conditions.push(`MATCH(co.company_name, co.industry, co.sub_industry, co.industry_served, co.specialization, co.associated_names, co.associated_websites, co.locations_details) AGAINST(? IN BOOLEAN MODE)`);
//     params.push(query.q);
//   }

//   const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
//   return { where, params };
// }

// /* -------------------- CACHE KEY -------------------- */
// function buildCacheKey(prefix, query, pagination) {
//   const keyObj = {
//     q: query.q || null,
//     filters: query,
//     pagination,
//   };
//   return `${prefix}:${Buffer.from(JSON.stringify(keyObj)).toString("base64")}`;
// }

// /* ============================================================
//    PEOPLE SEARCH
// ============================================================ */
// exports.searchPeople = async (req, res) => {
//   try {
//     const query = req.query || {};
//     const limit = Math.min(100, Math.max(1, Number(query.limit || 25)));
//     const page = Math.max(1, Number(query.page || 1));
//     const cursor = query.cursor ? Number(query.cursor) : null;
//     const useCursor = cursor !== null && !Number.isNaN(cursor);
//     const { key: sortKey, order: sortOrder } = pickSort(query.sortBy, query.sortOrder, PEOPLE_SORT_MAP, "name");

//     const cacheKey = buildCacheKey("peopleSearch", query, { useCursor, cursor, page, limit, sortKey, sortOrder });

//     // Try Redis cache
//     try {
//       const cached = await redisClient.get(cacheKey);
//       if (cached) return res.json({ success: true, cached: true, ...JSON.parse(cached) });
//     } catch (err) {
//       console.warn("Redis get error (people):", err.message);
//     }

//     const { where, params } = buildPeopleFilters(query, true);
//     const baseFrom = `FROM contacts c LEFT JOIN companies co ON c.company_id = co.id ${where}`;

//     // SELECT all columns except excluded ones
//     const contactCols = Object.keys({
//       website: 1, email_address: 1, domain: 1, email_status: 1, last_verified: 1, full_name: 1,
//       first_name: 1, middle_name: 1, last_name: 1, job_title: 1, direct_dial: 1, linkedin_url: 1,
//       city: 1, country: 1, state: 1, zip_code: 1, linkedin_connections: 1, gender: 1, experience: 1,
//       updated_date: 1, years_in_current_role: 1, previous_role_1: 1, previous_company_1: 1,
//       previous_role_2: 1, previous_company_2: 1, previous_role_3: 1, previous_company_3: 1,
//       previous_role_4: 1, previous_company_4: 1, previous_role_5: 1, previous_company_5: 1,
//       company_id: 1
//     });

//     const companyCols = Object.keys({
//       website: 1, company_name: 1, sub_industry: 1, industry: 1, founded_year: 1,
//       company_city: 1, company_state: 1, company_postal_code: 1, company_country: 1,
//       company_linkedin_url: 1, twitter_url: 1, facebook_url: 1, locations_details: 1,
//       sic_codes: 1, naics: 1, hq: 1, associated_websites: 1, associated_names: 1,
//       technology_spent: 1, web_technology_spent: 1, tech_stack: 1, ownership_type: 1,
//       last_updated: 1, product_based: 1, industry_served: 1, specialization: 1,
//       linkedin_employees: 1, actual_employee_size: 1
//     });

//     const selectCols = [
//       ...contactCols.map(col => `c.${col} AS contact_${col}`),
//       ...companyCols.map(col => `co.${col} AS company_${col}`)
//     ].join(", ");

//     if (useCursor) {
//       const comparator = sortOrder === "ASC" ? ">" : "<";
//       const cursorWhere = where ? `${where} AND c.id ${comparator} ?` : `WHERE c.id ${comparator} ?`;
//       const cursorParams = [...params, cursor];

//       const selectSql = `SELECT ${selectCols} FROM contacts c LEFT JOIN companies co ON c.company_id = co.id ${cursorWhere} ORDER BY ${sortKey} ${sortOrder} LIMIT ?`;
//       const [rowsRes] = await pool.query(selectSql, [...cursorParams, limit]);
//       const rows = rowsRes || [];
//       const hasMore = rows.length === limit;
//       const nextCursor = hasMore ? rows[rows.length - 1].contact_company_id : null;
//       const response = { page: null, limit, total: null, totalPages: null, data: rows, hasMore, nextCursor };

//       await redisClient.set(cacheKey, JSON.stringify(response), 'EX', CACHE_TTL);

//       return res.json({ success: true, cached: false, ...response });
//     }

//     const countSql = `SELECT COUNT(*) AS total ${baseFrom}`;
//     const [countRows] = await pool.query(countSql, params);
//     const total = countRows[0]?.total || 0;

//     const offset = (page - 1) * limit;
//     const selectSql = `SELECT ${selectCols} FROM contacts c LEFT JOIN companies co ON c.company_id = co.id ${where} ORDER BY ${sortKey} ${sortOrder} LIMIT ? OFFSET ?`;
//     const [rowsRes] = await pool.query(selectSql, [...params, limit, offset]);
//     const rows = rowsRes || [];

//     const response = { page, limit, total, totalPages: Math.ceil(total / limit), data: rows };
//     await redisClient.set(cacheKey, JSON.stringify(response), 'EX', CACHE_TTL);

//     res.json({ success: true, cached: false, ...response });

//   } catch (err) {
//     console.error("searchPeople error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// /* ============================================================
//    COMPANY SEARCH
// ============================================================ */
// exports.searchCompanies = async (req, res) => {
//   try {
//     const query = req.query || {};
//     const limit = Math.min(100, Math.max(1, Number(query.limit || 25)));
//     const page = Math.max(1, Number(query.page || 1));
//     const cursor = query.cursor ? Number(query.cursor) : null;
//     const useCursor = cursor !== null && !Number.isNaN(cursor);
//     const { key: sortKey, order: sortOrder } = pickSort(query.sortBy, query.sortOrder, COMPANY_SORT_MAP, "company_name");

//     const cacheKey = buildCacheKey("companySearch", query, { useCursor, cursor, page, limit, sortKey, sortOrder });

//     try {
//       const cached = await redisClient.get(cacheKey);
//       if (cached) return res.json({ success: true, cached: true, ...JSON.parse(cached) });
//     } catch (err) {
//       console.warn("Redis get error (company):", err.message);
//     }

//     const { where, params } = buildCompanyFilters(query, true);
//     const baseFrom = `FROM companies co ${where}`;

//     const companyCols = Object.keys({
//       website: 1, company_name: 1, sub_industry: 1, industry: 1, founded_year: 1,
//       company_city: 1, company_state: 1, company_postal_code: 1, company_country: 1,
//       company_linkedin_url: 1, twitter_url: 1, facebook_url: 1, locations_details: 1,
//       sic_codes: 1, naics: 1, hq: 1, associated_websites: 1, associated_names: 1,
//       technology_spent: 1, web_technology_spent: 1, tech_stack: 1, ownership_type: 1,
//       last_updated: 1, product_based: 1, industry_served: 1, specialization: 1,
//       linkedin_employees: 1, actual_employee_size: 1
//     });

//     const selectCols = companyCols.map(col => `co.${col} AS ${col}`).join(", ");

//     if (useCursor) {
//       const comparator = sortOrder === "ASC" ? ">" : "<";
//       const cursorWhere = where ? `${where} AND co.id ${comparator} ?` : `WHERE co.id ${comparator} ?`;
//       const cursorParams = [...params, cursor];
//       const selectSql = `SELECT ${selectCols} FROM companies co ${cursorWhere} ORDER BY ${sortKey} ${sortOrder} LIMIT ?`;

//       const [rowsRes] = await pool.query(selectSql, [...cursorParams, limit]);
//       const rows = rowsRes || [];
//       const hasMore = rows.length === limit;
//       const nextCursor = hasMore ? rows[rows.length - 1].id : null;

//       const response = { page: null, limit, total: null, totalPages: null, data: rows, hasMore, nextCursor };
//       await redisClient.set(cacheKey, JSON.stringify(response), 'EX', CACHE_TTL);

//       return res.json({ success: true, cached: false, ...response });
//     }

//     const countSql = `SELECT COUNT(*) AS total ${baseFrom}`;
//     const [countRows] = await pool.query(countSql, params);
//     const total = countRows[0]?.total || 0;

//     const offset = (page - 1) * limit;
//     const selectSql = `SELECT ${selectCols} FROM companies co ${where} ORDER BY ${sortKey} ${sortOrder} LIMIT ? OFFSET ?`;
//     const [rowsRes] = await pool.query(selectSql, [...params, limit, offset]);
//     const rows = rowsRes || [];

//     const response = { page, limit, total, totalPages: Math.ceil(total / limit), data: rows };
//     await redisClient.set(cacheKey, JSON.stringify(response), 'EX', CACHE_TTL);

//     res.json({ success: true, cached: false, ...response });

//   } catch (err) {
//     console.error("searchCompanies error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };
