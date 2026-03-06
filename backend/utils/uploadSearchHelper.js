const fs = require("fs");
const path = require("path");
const multer = require("multer");
const xlsx = require("xlsx");
const stringSimilarity = require("string-similarity");
const { Client } = require("@elastic/elasticsearch");

// ----------------- Elasticsearch Client -----------------
const esClient = new Client({
  node: process.env.ELASTIC_URL || "https://localhost:9200",
  auth: {
    username: process.env.ELASTIC_USER || "elastic",
    password: process.env.ELASTIC_PASS || "changeme",
  },
  tls: { rejectUnauthorized: false },
});

// ----------------- Multer -----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

// ----------------- Column Synonyms -----------------
const columnSynonyms = {
  full_name: ["full name", "name", "contact name"],
  email_address: ["email", "email id", "email address"],
  job_title: ["job title", "designation", "position"],
  linkedin_url: ["linkedin", "linkedin url"],
  company_city: ["company city", "company town"],
  city: ["city", "town"],
  state: ["state", "region", "province"],
  country: ["country"],
  domain: ["domain", "website", "company domain"],
  direct_dial: ["phone", "mobile"],
  experience: ["experience", "exp", "years experience"],
  years_in_current_role: ["years in current role"],
  company_name: ["company", "organization", "company name", "companyname"],
  website: ["website", "domain", "url"],
  industry: ["industry", "sector"],
  sub_industry: ["sub industry", "category"],
  sic_codes: ["sic", "sic code"],
  gender: ["gender", "sex"],
  linkedin_connections: ["linkedin connections", "connections"],
  email_status: ["email status", "status"],
  founded_year: ["founded year", "founded in", "founded"],
  company_linkedin_url: ["company linkedin url", "linkedin company url"],
  facebook_url: ["facebook", "facebook url", "company facebook", "company facebook url"],
  twitter_url: ["twitter", "twitter url", "company twitter", "company twitter url"],
  naics: ["naics", "nic"],
  technology_spent: ["technologyspent", "techspent"],
  web_technology_spent: ["webtechnologyspent", "webspent", "webtechspent"],
  linkedin_employees: ["linkedin employees", "employees on linkedin", "employee count linkedin"],
  actual_employee_size: [
    "actual employee size",
    "employee size",
    "no of employees",
    "number of employees",
    "employee count",
    "staff size",
    "team size",
    "headcount",
  ],
};

// ----------------- Helpers -----------------
function normalizeKey(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function detectColumnsFuzzy(headerKeys, type) {
  const detected = [];
  headerKeys.forEach((key) => {
    const cleanKey = normalizeKey(key);
    let bestMatch = null;
    let bestScore = 0;

    for (const [dbCol, synonyms] of Object.entries(columnSynonyms)) {
      if (
        type === "companies" &&
        ![
          "company_name",
          "website",
          "industry",
          "sub_industry",
          "sic_codes",
          "founded_year",
          "company_linkedin_url",
          "twitter_url",
          "facebook_url",
          "naics",
          "web_technology_spent",
          "technology_spent",
          "linkedin_employees",
          "actual_employee_size",
        ].includes(dbCol)
      )
        continue;

      if (type === "contacts" && !["company_name", "website"].includes(dbCol) && dbCol.startsWith("company_"))
        continue;

      synonyms.forEach((s) => {
        const cleanSyn = normalizeKey(s);
        const score = stringSimilarity.compareTwoStrings(cleanKey, cleanSyn);
        if (score > bestScore && score > 0.55) {
          bestMatch = dbCol;
          bestScore = score;
        }
      });
    }

    if (bestMatch) detected.push({ fileKey: key, dbColumn: bestMatch });
  });
  return detected;
}

function extractDataFromFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const workbook =
    ext === ".csv"
      ? xlsx.read(fs.readFileSync(filePath, "utf8"), { type: "string" })
      : xlsx.readFile(filePath);

  const sheetName = workbook.SheetNames[0];
  return xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
}

// Reuse your ES query builder as-is
const { buildESQuery } = require("../utils/buildESQuery");

module.exports = {
  esClient,
  upload,
  detectColumnsFuzzy,
  extractDataFromFile,
  buildESQuery,
};
