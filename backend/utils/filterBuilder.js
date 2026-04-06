// utils/filterBuilder.js
// Shared filter builder used by searchController and workers/exportWorker

// NOTE: This file is a near-verbatim extraction of the filter-building helpers
// and functions previously inside controllers/searchController.js

function parseMultiValues(val) {
  if (val === undefined || val === null) return null;
  if (Array.isArray(val))
    return val.map((v) => String(v).trim()).filter(Boolean);
  const s = String(val).trim();
  if (!s) return null;
  if (s.includes(","))
    return s
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
  return [s];
}

function placeholders(arr) {
  return arr.map(() => "?").join(",");
}

function addInCondition(column, rawParam, conditions, params, operator = "AND") {
  const arr = parseMultiValues(rawParam);
  if (!arr || !arr.length) return;
  const op = operator === "OR" ? " OR " : " AND ";
  if (operator === "OR") {
    const ph = arr.map(() => "?").join(",");
    conditions.push(`${column} IN (${ph})`);
    params.push(...arr);
  } else {
    conditions.push("(" + arr.map(() => `${column} = ?`).join(op) + ")");
    params.push(...arr);
  }
}

function addOrLikeMulti(column, raw, conditions, params, operator = "AND") {
  const arr = parseMultiValues(raw);
  if (!arr || arr.length === 0) return;
  const op = operator === "OR" ? " OR " : " AND ";
  const likes = arr.map(() => `${column} LIKE ?`).join(op);
  conditions.push("(" + likes + ")");
  params.push(...arr.map((v) => `%${v}%`));
}

function addOrLikeMultiAcrossColumns(columns, raw, conditions, params, operator = "AND") {
  const terms = parseMultiValues(raw);
  if (!terms || terms.length === 0) return;

  const innerOp = operator === "OR" ? " OR " : " AND ";
  // A term across multiple columns means (col1 LIKE T OR col2 LIKE T) for that term.
  // Then we join the multiple terms using our operator globally across the fields
  const termGroups = terms.map(
    () => "(" + columns.map((col) => `${col} LIKE ?`).join(" OR ") + ")",
  );

  conditions.push("(" + termGroups.join(innerOp) + ")");
  terms.forEach((t) => {
    params.push(...columns.map(() => `%${t}%`));
  });
}

function addIncludeExclude(column, includeRaw, excludeRaw, conditions, params, operator = "AND") {
  const includeArr = parseMultiValues(includeRaw);
  const excludeArr = parseMultiValues(excludeRaw);
  const op = operator === "OR" ? " OR " : " AND ";
  if (includeArr && includeArr.length) {
    if (operator === "OR") {
      const ph = includeArr.map(() => "?").join(",");
      conditions.push(`${column} IN (${ph})`);
      params.push(...includeArr);
    } else {
      conditions.push("(" + includeArr.map(() => `${column} = ?`).join(op) + ")");
      params.push(...includeArr);
    }
  }

  if (excludeArr && excludeArr.length) {
    const ph = excludeArr.map(() => "?").join(",");
    conditions.push(`${column} NOT IN (${ph})`);
    params.push(...excludeArr);
  }
}

function addIncludeExcludeLike(
  column,
  includeRaw,
  excludeRaw,
  conditions,
  params,
  operator = "AND"
) {
  const inc = parseMultiValues(includeRaw);
  const exc = parseMultiValues(excludeRaw);
  const op = operator === "OR" ? " OR " : " AND ";
  if (inc?.length) {
    conditions.push("(" + inc.map(() => `${column} LIKE ?`).join(op) + ")");
    params.push(...inc.map((v) => `%${v}%`));
  }
  if (exc?.length) {
    conditions.push(
      "(" + exc.map(() => `${column} NOT LIKE ?`).join(" AND ") + ")",
    );
    params.push(...exc.map((v) => `%${v}%`));
  }
}

function addIncludeExcludeLikeAcrossColumns(
  columns,
  includeRaw,
  excludeRaw,
  conditions,
  params,
  operator = "AND"
) {
  const inc = parseMultiValues(includeRaw);
  const exc = parseMultiValues(excludeRaw);
  const op = operator === "OR" ? " OR " : " AND ";
  if (inc && inc.length) {
    const orGroups = inc.map(
      () => "(" + columns.map((col) => `${col} LIKE ?`).join(" OR ") + ")",
    );
    conditions.push("(" + orGroups.join(op) + ")");
    inc.forEach((t) => {
      params.push(...columns.map(() => `%${t}%`));
    });
  }

  if (exc && exc.length) {
    const notGroups = exc.map(
      () => "NOT (" + columns.map((col) => `${col} LIKE ?`).join(" OR ") + ")",
    );
    conditions.push(notGroups.join(" AND "));
    exc.forEach((t) => {
      params.push(...columns.map(() => `%${t}%`));
    });
  }
}

function buildOrLike(fieldNames, value, conditions, params) {
  if (!value) return;
  const likes = fieldNames.map((fn) => `${fn} LIKE ?`);
  conditions.push("(" + likes.join(" OR ") + ")");
  params.push(...Array(fieldNames.length).fill(`%${value}%`));
}

// ------------------ buildPeopleFilters ------------------
function buildPeopleFilters(query, useFulltext = true, userId = null, operator = "AND") {
  const conditions = [];
  const params = [];
  const incExportNames = parseMultiValues(query.include_export_name);
  const excExportNames = parseMultiValues(query.exclude_export_name);
  const incExportIds = parseMultiValues(query.include_export_id);
  const excExportIds = parseMultiValues(query.exclude_export_id);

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

  // Fulltext / q
  if (query.q && useFulltext) {
    const MATCH_CONTACTS = `
      MATCH(
        c.full_name, c.job_title, c.experience,
        c.previous_role_1, c.previous_role_2, c.previous_role_3, c.previous_role_4, c.previous_role_5,
        c.previous_company_1, c.previous_company_2, c.previous_company_3, c.previous_company_4, c.previous_company_5
      ) AGAINST(? IN BOOLEAN MODE)
    `;
    if (query.includeCompanyLike !== "false") {
      conditions.push(`( ${MATCH_CONTACTS} OR co.company_name LIKE ? )`);
      params.push(query.q, `%${query.q}%`);
    } else {
      conditions.push(MATCH_CONTACTS);
      params.push(query.q);
    }
  } else if (query.q && !useFulltext) {
    const qlike = `%${query.q}%`;
    conditions.push(
      "(" +
        [
          "c.full_name LIKE ?",
          "c.job_title LIKE ?",
          "c.experience LIKE ?",
          "c.previous_role_1 LIKE ?",
          "c.previous_company_1 LIKE ?",
          "c.company_name LIKE ?",
          "c.website LIKE ?",
        ].join(" OR ") +
        ")",
    );
    params.push(qlike, qlike, qlike, qlike, qlike, qlike, qlike);
  }

  addIncludeExclude(
    "c.country",
    query.include_country,
    query.exclude_country,
    conditions,
    params,
    operator
  );
  addIncludeExclude(
    "c.state",
    query.include_state,
    query.exclude_state,
    conditions,
    params,
    operator
  );
  addIncludeExclude(
    "c.city",
    query.include_city,
    query.exclude_city,
    conditions,
    params,
    operator
  );
  addIncludeExclude(
    "c.zip_code",
    query.include_zip_code,
    query.exclude_zip_code,
    conditions,
    params,
    operator
  );

  if (query.city) {
    addOrLikeMulti("c.city", query.city, conditions, params, operator);
  }
  if (query.zip_code) {
    addOrLikeMulti("c.zip_code", query.zip_code, conditions, params, operator);
  }

  addIncludeExcludeLike(
    "c.company_name",
    query.include_company_name,
    query.exclude_company_name,
    conditions,
    params,
    operator
  );
  if (query.company_name)
    addOrLikeMulti("c.company_name", query.company_name, conditions, params, operator);

  addIncludeExcludeLike(
    "c.website",
    query.include_company_website,
    query.exclude_company_website,
    conditions,
    params,
    operator
  );
  if (query.website)
    addOrLikeMulti("c.website", query.website, conditions, params, operator);

  addIncludeExcludeLike(
    "c.linkedin_url",
    query.include_linkedin_url,
    query.exclude_linkedin_url,
    conditions,
    params,
    operator
  );

  addIncludeExcludeLike(
    "c.job_title",
    query.include_job_title,
    query.exclude_job_title,
    conditions,
    params,
    operator
  );
  if (query.job_title)
    addOrLikeMulti("c.job_title", query.job_title, conditions, params, operator);

  addIncludeExcludeLikeAcrossColumns(
    [
      "c.previous_company_1",
      "c.previous_company_2",
      "c.previous_company_3",
      "c.previous_company_4",
      "c.previous_company_5",
    ],
    query.include_previous_company,
    query.exclude_previous_company,
    conditions,
    params,
    operator
  );

  if (query.previous_company) {
    addOrLikeMultiAcrossColumns(
      [
        "c.previous_company_1",
        "c.previous_company_2",
        "c.previous_company_3",
        "c.previous_company_4",
        "c.previous_company_5",
      ],
      query.previous_company,
      conditions,
    params,
    operator
  );
  }

  addIncludeExcludeLikeAcrossColumns(
    [
      "c.previous_role_1",
      "c.previous_role_2",
      "c.previous_role_3",
      "c.previous_role_4",
      "c.previous_role_5",
    ],
    query.include_previous_role,
    query.exclude_previous_role,
    conditions,
    params,
    operator
  );

  if (query.previous_role) {
    addOrLikeMultiAcrossColumns(
      [
        "c.previous_role_1",
        "c.previous_role_2",
        "c.previous_role_3",
        "c.previous_role_4",
        "c.previous_role_5",
      ],
      query.previous_role,
      conditions,
    params,
    operator
  );
  }

  // addIncludeExcludeLike(
  //   "c.company_name",
  //   query.include_company_name,
  //   query.exclude_company_name,
  //   conditions,
  //   params,
  //   operator
  // );
  if (query.company_name)
    addOrLikeMulti("c.company_name", query.company_name, conditions, params, operator);

  addIncludeExcludeLike(
    "c.website",
    query.include_company_website,
    query.exclude_company_website,
    conditions,
    params,
    operator
  );
  if (query.website)
    addOrLikeMulti("c.website", query.website, conditions, params, operator);

  addIncludeExclude(
    "co.industry",
    query.include_industry,
    query.exclude_industry,
    conditions,
    params,
    operator
  );
  addIncludeExclude(
    "co.company_country",
    query.include_company_country,
    query.exclude_company_country,
    conditions,
    params,
    operator
  );

  if (query.full_name) {
    addOrLikeMulti("c.full_name", query.full_name, conditions, params, operator);
  }

  if (query.linkedin_url !== undefined) {
    if (query.linkedin_url === "true" || query.linkedin_url === true) {
      conditions.push("c.linkedin_url IS NOT NULL AND c.linkedin_url <> ''");
    } else if (query.linkedin_url === "false" || query.linkedin_url === false) {
      conditions.push("(c.linkedin_url IS NULL OR c.linkedin_url = '')");
    } else {
      addOrLikeMulti("c.linkedin_url", query.linkedin_url, conditions, params, operator);
    }
  }

  // if (query.job_title) {
  //   conditions.push("c.job_title LIKE ?");
  //   params.push(`%${query.job_title}%`);
  // }
  // if (query.experience) {
  //   conditions.push("c.experience LIKE ?");
  //   params.push(`%${query.experience}%`);
  // }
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

  if (query.company_id)
    addInCondition("c.company_id", query.company_id, conditions, params, operator);

  if (query.country)
    addInCondition("c.country", query.country, conditions, params, operator);
  if (query.state) addInCondition("c.state", query.state, conditions, params, operator);

  // if (query.city) {
  //   const cities = parseMultiValues(query.city);
  //   if (cities && cities.length === 1) {
  //     conditions.push("c.city LIKE ?");
  //     params.push(`%${cities[0]}%`);
  //   } else if (cities && cities.length > 1) {
  //     const likeConds = cities.map(() => "c.city LIKE ?").join(" OR ");
  //     conditions.push("(" + likeConds + ")");
  //     params.push(...cities.map((c) => `%${c}%`));
  //   }
  // }

  if (query.city) {
    addOrLikeMulti("c.city", query.city, conditions, params, operator);
  }

  if (query.zip_code)
    addInCondition("c.zip_code", query.zip_code, conditions, params, operator);

  const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
  return { where, params };
}

// ------------------ buildCompanyFilters ------------------
function buildCompanyFilters(query, useFulltext = true, userId = null, operator = "AND") {
  const conditions = [];
  const params = [];

  const incExportNames = parseMultiValues(query.include_export_name);
  const excExportNames = parseMultiValues(query.exclude_export_name);
  const incExportIds = parseMultiValues(query.include_export_id);
  const excExportIds = parseMultiValues(query.exclude_export_id);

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
    conditions.push(
      "(" +
        [
          "co.company_name LIKE ?",
          "co.industry LIKE ?",
          "co.sub_industry LIKE ?",
          "co.industry_served LIKE ?",
          "co.specialization LIKE ?",
          "co.associated_names LIKE ?",
          "co.associated_websites LIKE ?",
          "co.locations_details LIKE ?",
        ].join(" OR ") +
        ")",
    );
    params.push(qlike, qlike, qlike, qlike, qlike, qlike, qlike, qlike);
  }

  addIncludeExcludeLike(
    "co.company_name",
    query.include_company_name,
    query.exclude_company_name,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.website",
    query.include_website,
    query.exclude_website,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.sic_codes",
    query.include_sic_codes,
    query.exclude_sic_codes,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.naics",
    query.include_naics,
    query.exclude_naics,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.company_linkedin_url",
    query.include_company_linkedin_url,
    query.exclude_company_linkedin_url,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.associated_names",
    query.include_associated_names,
    query.exclude_associated_names,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.associated_websites",
    query.include_associated_websites,
    query.exclude_associated_websites,
    conditions,
    params,
    operator
  );

  addIncludeExcludeLike(
    "co.hq",
    query.include_hq,
    query.exclude_hq,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.ownership_type",
    query.include_ownership_type,
    query.exclude_ownership_type,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.product_based",
    query.include_product_based,
    query.exclude_product_based,
    conditions,
    params,
    operator
  );

  addIncludeExcludeLike(
    "co.industry",
    query.include_industry,
    query.exclude_industry,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.sub_industry",
    query.include_sub_industry,
    query.exclude_sub_industry,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.industry_served",
    query.include_industry_served,
    query.exclude_industry_served,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.specialization",
    query.include_specialization,
    query.exclude_specialization,
    conditions,
    params,
    operator
  );

  addIncludeExcludeLike(
    "co.company_country",
    query.include_company_country,
    query.exclude_company_country,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.company_state",
    query.include_company_state,
    query.exclude_company_state,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.company_city",
    query.include_company_city,
    query.exclude_company_city,
    conditions,
    params,
    operator
  );
  addIncludeExcludeLike(
    "co.company_postal_code",
    query.include_company_postal_code,
    query.exclude_company_postal_code,
    conditions,
    params,
    operator
  );

  // if (query.company_name) {
  //   addOrLikeMulti("co.company_name", query.company_name, conditions, params, operator);
  // }
  if (query.website) {
    addOrLikeMulti("co.website", query.website, conditions, params, operator);
  }
  if (query.hq) {
    addOrLikeMulti("co.hq", query.hq, conditions, params, operator);
  }

  if (query.industry) {
    addOrLikeMulti("co.industry", query.industry, conditions, params, operator);
  }
  if (query.sub_industry) {
    addOrLikeMulti("co.sub_industry", query.sub_industry, conditions, params, operator);
  }
  if (query.industry_served) {
    addOrLikeMulti(
      "co.industry_served",
      query.industry_served,
      conditions,
    params,
    operator
  );
  }
  if (query.specialization) {
    addOrLikeMulti(
      "co.specialization",
      query.specialization,
      conditions,
    params,
    operator
  );
  }
  if (query.sic_codes) {
    addOrLikeMulti("co.sic_codes", query.sic_codes, conditions, params, operator);
  }
  if (query.naics) {
    addOrLikeMulti("co.naics", query.naics, conditions, params, operator);
  }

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

  if (query.ownership_type) {
    addOrLikeMulti(
      "co.ownership_type",
      query.ownership_type,
      conditions,
    params,
    operator
  );
  }
  if (query.product_based) {
    addOrLikeMulti("co.product_based", query.product_based, conditions, params, operator);
  }
  if (query.founded_year_min) {
    conditions.push("co.founded_year >= ?");
    params.push(Number(query.founded_year_min));
  }
  if (query.founded_year_max) {
    conditions.push("co.founded_year <= ?");
    params.push(Number(query.founded_year_max));
  }
  if (query.number_of_locations_min) {
    conditions.push("co.number_of_locations >= ?");
    params.push(Number(query.number_of_locations_min));
  }
  if (query.number_of_locations_max) {
    conditions.push("co.number_of_locations <= ?");
    params.push(Number(query.number_of_locations_max));
  }

  if (query.company_country) {
    addOrLikeMulti(
      "co.company_country",
      query.company_country,
      conditions,
    params,
    operator
  );
  }
  if (query.company_state) {
    addOrLikeMulti("co.company_state", query.company_state, conditions, params, operator);
  }
  if (query.company_city) {
    addOrLikeMulti("co.company_city", query.company_city, conditions, params, operator);
  }
  if (query.company_postal_code) {
    addOrLikeMulti(
      "co.company_postal_code",
      query.company_postal_code,
      conditions,
    params,
    operator
  );
  }
  if (query.locations_details) {
    addOrLikeMulti(
      "co.locations_details",
      query.locations_details,
      conditions,
    params,
    operator
  );
  }

  if (query.company_linkedin_url !== undefined) {
    if (
      query.company_linkedin_url === "true" ||
      query.company_linkedin_url === true
    ) {
      conditions.push(
        "co.company_linkedin_url IS NOT NULL AND co.company_linkedin_url <> ''",
      );
    } else if (
      query.company_linkedin_url === "false" ||
      query.company_linkedin_url === false
    ) {
      conditions.push(
        "(co.company_linkedin_url IS NULL OR co.company_linkedin_url = '')",
      );
    } else {
      addOrLikeMulti(
        "co.company_linkedin_url",
        query.company_linkedin_url,
        conditions,
    params,
    operator
  );
    }
  }
  if (query.associated_names) {
    addOrLikeMulti(
      "co.associated_names",
      query.associated_names,
      conditions,
    params,
    operator
  );
  }
  if (query.associated_websites) {
    addOrLikeMulti(
      "co.associated_websites",
      query.associated_websites,
      conditions,
    params,
    operator
  );
  }

  const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
  return { where, params };
}

module.exports = {
  parseMultiValues,
  placeholders,
  addInCondition,
  addOrLikeMulti,
  addOrLikeMultiAcrossColumns,
  addIncludeExclude,
  addIncludeExcludeLike,
  addIncludeExcludeLikeAcrossColumns,
  buildOrLike,
  buildPeopleFilters,
  buildCompanyFilters,
};
