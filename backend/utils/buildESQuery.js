// utils/buildESQuery.js

function buildESQuery(detected, rows) {
  const shouldQueries = [];

  // --- Step 1: Pre-detect numeric/range-friendly columns ---
  const numericCols = detectNumericColumns(detected, rows);

  // --- Step 2: Build queries per row ---
  for (const row of rows) {
    const mustQueries = [];

    for (const { fileKey, dbColumn } of detected) {
      const rawVal = row[fileKey];
      if (!rawVal) continue;

      const cleanVal = String(rawVal).trim();
      const lowerVal = cleanVal.toLowerCase();
      const isNumeric = numericCols.has(fileKey);

      if (isNumeric) {
        mustQueries.push(...buildNumericQueries(dbColumn, cleanVal));
      } else {
        mustQueries.push(...buildTextQueries(dbColumn, cleanVal, lowerVal));
      }
    }

    if (mustQueries.length > 0) {
      shouldQueries.push({ bool: { must: mustQueries } });
    }
  }

  // --- Step 3: Combine all per-row queries ---
  return {
    bool: {
      should: shouldQueries,
      minimum_should_match: 1,
    },
  };
}

/**
 * Detect columns that are numeric or represent range/size
 */
function detectNumericColumns(detected, rows) {
  const numericCols = new Set();

  for (const { fileKey, dbColumn } of detected) {
    const sampleVals = rows
      .map((r) => String(r[fileKey] || "").trim())
      .filter((v) => v !== "")
      .slice(0, 10); // use only first 10 for speed

    for (const val of sampleVals) {
      // Always treat these as numeric
      if (
        [
          "founded_year",
          "naics",
          "technology_spent",
          "web_technology_spent",
          "actual_employee_size",
          "linkedin_employees",
        ].includes(dbColumn)
      ) {
        numericCols.add(fileKey);
        break;
      }

      if (/^\d+$/.test(val) || /^\d+\s*[-+]/.test(val)) {
        numericCols.add(fileKey);
        break;
      }
    }
  }

  return numericCols;
}

/**
 * Build numeric-type ES queries (range, >=, term, fallback text)
 */
function buildNumericQueries(dbColumn, cleanVal) {
  const queries = [];
  const normalizedVal = cleanVal.replace(/[^\d\-+]/g, " ").trim();

  const rangeMatch = normalizedVal.match(/(\d+)\s*-\s*(\d+)/);
  const plusMatch = normalizedVal.match(/(\d+)\s*\+/);
  const numberMatch = normalizedVal.match(/^\d+$/);

  if (rangeMatch) {
    queries.push({
      range: { [dbColumn]: { gte: +rangeMatch[1], lte: +rangeMatch[2] } },
    });
  } else if (plusMatch) {
    queries.push({
      range: { [dbColumn]: { gte: +plusMatch[1] } },
    });
  } else if (numberMatch) {
    // Try numeric match, fallback to text
    queries.push({
      bool: {
        should: [
          { term: { [dbColumn]: +cleanVal } },
          { match_phrase_prefix: { [dbColumn]: cleanVal } },
        ],
        minimum_should_match: 1,
      },
    });
  } else {
    // fallback fuzzy text for inconsistent input
    queries.push({
      match_phrase_prefix: { [dbColumn]: cleanVal },
    });
  }

  return queries;
}

/**
 * Build text-type ES queries with proper normalization per field type
 */
function buildTextQueries(dbColumn, cleanVal, lowerVal) {
  const queries = [];

  if (dbColumn === "gender") {
    queries.push({
      match: {
        [dbColumn]: { query: lowerVal, operator: "and", fuzziness: "AUTO" },
      },
    });
  }

  else if (
    [
      "website",
      "domain",
      "company_domain",
      "company_linkedin_url",
      "facebook_url",
      "twitter_url",
      "technology_spent",
      "web_technology_spent",
      "actual_employee_size",
      "linkedin_employees",
    ].includes(dbColumn)
  ) {
    const normalizedVal = cleanVal
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .toLowerCase();

    queries.push({
      bool: {
        should: [
          { wildcard: { [`${dbColumn}.keyword`]: `*${normalizedVal}*` } },
          { wildcard: { [dbColumn]: `*${normalizedVal}*` } },
          { match_phrase: { [dbColumn]: normalizedVal } },
        ],
        minimum_should_match: 1,
      },
    });
  }

  else if (dbColumn === "company_name") {
    queries.push({
      match: {
        [dbColumn]: { query: cleanVal, fuzziness: "AUTO", operator: "and" },
      },
    });
  }

  else if (dbColumn === "company_city") {
    queries.push({
      match: {
        [dbColumn]: { query: cleanVal, fuzziness: "AUTO", operator: "and" },
      },
    });
  }

  else {
    queries.push({
      match_phrase_prefix: { [dbColumn]: cleanVal },
    });
  }

  return queries;
}

module.exports = { buildESQuery };
