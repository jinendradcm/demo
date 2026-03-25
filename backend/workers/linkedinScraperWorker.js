require("dotenv").config();
const { chromium, firefox } = require("playwright");
const pool = require("../config/dbPool");
const { AutomationJob, AutomationLog, Company } = require("../models");
const { syncCompanyToES } = require("../services/esSync");
const AmqpConnection = require("../config/amqp");
const pLimit = require("p-limit");
const si = require("systeminformation");
const path = require("path");
const fs = require("fs");
const axios = require("axios");
const url = require("url");
let SHOULD_STOP = false;

// ---------------- CONFIG ---------------- //
const SCRAPER_QUEUE = "linkedin_scraper_queue";
const WEBSHARE_API_KEY = process.env.WEBSHARE_API_KEY;
const HEADLESS = process.env.HEADLESS !== "false";
const BROWSER_TYPE = process.env.BROWSER_TYPE || "firefox";
const USE_PROXY = process.env.USE_PROXY === "true";
const ROTATE_PROXIES_PER_REQUEST = true;
const MAX_RETRIES = 3;
const NAVIGATION_TIMEOUT = 45000;
const PAGE_TIMEOUT = 30000;
const MIN_DELAY = 2;
const MAX_DELAY = 9;

// Browser fingerprinting protection
const EXTRA_HEADERS = {
  "Accept-Language": "en-US,en;q=0.9",
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
  "Accept-Encoding": "gzip, deflate, br",
  DNT: "1",
  Connection: "keep-alive",
  "Upgrade-Insecure-Requests": "1",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
  "Cache-Control": "max-age=0",
};

const USER_AGENTS = {
  chrome:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  firefox:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0",
};

// Country code mapping
const COUNTRY_MAP = {
  AF: "Afghanistan",
  AL: "Albania",
  DZ: "Algeria",
  AS: "American Samoa",
  AD: "Andorra",
  AO: "Angola",
  AI: "Anguilla",
  AQ: "Antarctica",
  AG: "Antigua and Barbuda",
  AR: "Argentina",
  AM: "Armenia",
  AW: "Aruba",
  AU: "Australia",
  AT: "Austria",
  AZ: "Azerbaijan",
  BS: "Bahamas",
  BH: "Bahrain",
  BD: "Bangladesh",
  BB: "Barbados",
  BY: "Belarus",
  BE: "Belgium",
  BZ: "Belize",
  BJ: "Benin",
  BM: "Bermuda",
  BT: "Bhutan",
  BO: "Bolivia",
  BA: "Bosnia and Herzegovina",
  BW: "Botswana",
  BR: "Brazil",
  IO: "British Indian Ocean Territory",
  VG: "British Virgin Islands",
  BN: "Brunei",
  BG: "Bulgaria",
  BF: "Burkina Faso",
  MM: "Myanmar",
  BI: "Burundi",
  KH: "Cambodia",
  CM: "Cameroon",
  CA: "Canada",
  CV: "Cape Verde",
  KY: "Cayman Islands",
  CF: "Central African Republic",
  TD: "Chad",
  CL: "Chile",
  CN: "China",
  CX: "Christmas Island",
  CC: "Cocos Islands",
  CO: "Colombia",
  KM: "Comoros",
  CG: "Republic of the Congo",
  CD: "Democratic Republic of the Congo",
  CK: "Cook Islands",
  CR: "Costa Rica",
  HR: "Croatia",
  CU: "Cuba",
  CW: "Curacao",
  CY: "Cyprus",
  CZ: "Czech Republic",
  DK: "Denmark",
  DJ: "Djibouti",
  DM: "Dominica",
  DO: "Dominican Republic",
  TL: "East Timor",
  EC: "Ecuador",
  EG: "Egypt",
  SV: "El Salvador",
  GQ: "Equatorial Guinea",
  ER: "Eritrea",
  EE: "Estonia",
  ET: "Ethiopia",
  FK: "Falkland Islands",
  FO: "Faroe Islands",
  FJ: "Fiji",
  FI: "Finland",
  FR: "France",
  PF: "French Polynesia",
  GA: "Gabon",
  GM: "Gambia",
  GE: "Georgia",
  DE: "Germany",
  GH: "Ghana",
  GI: "Gibraltar",
  GR: "Greece",
  GL: "Greenland",
  GD: "Grenada",
  GU: "Guam",
  GT: "Guatemala",
  GG: "Guernsey",
  GN: "Guinea",
  GW: "Guinea-Bissau",
  GY: "Guyana",
  HT: "Haiti",
  HN: "Honduras",
  HK: "Hong Kong",
  HU: "Hungary",
  IS: "Iceland",
  IN: "India",
  ID: "Indonesia",
  IR: "Iran",
  IQ: "Iraq",
  IE: "Ireland",
  IM: "Isle of Man",
  IL: "Israel",
  IT: "Italy",
  CI: "Ivory Coast",
  JM: "Jamaica",
  JP: "Japan",
  JE: "Jersey",
  JO: "Jordan",
  KZ: "Kazakhstan",
  KE: "Kenya",
  KI: "Kiribati",
  XK: "Kosovo",
  KW: "Kuwait",
  KG: "Kyrgyzstan",
  LA: "Laos",
  LV: "Latvia",
  LB: "Lebanon",
  LS: "Lesotho",
  LR: "Liberia",
  LY: "Libya",
  LI: "Liechtenstein",
  LT: "Lithuania",
  LU: "Luxembourg",
  MO: "Macau",
  MK: "Macedonia",
  MG: "Madagascar",
  MW: "Malawi",
  MY: "Malaysia",
  MV: "Maldives",
  ML: "Mali",
  MT: "Malta",
  MH: "Marshall Islands",
  MR: "Mauritania",
  MU: "Mauritius",
  YT: "Mayotte",
  MX: "Mexico",
  FM: "Micronesia",
  MD: "Moldova",
  MC: "Monaco",
  MN: "Mongolia",
  ME: "Montenegro",
  MS: "Montserrat",
  MA: "Morocco",
  MZ: "Mozambique",
  NA: "Namibia",
  NR: "Nauru",
  NP: "Nepal",
  NL: "Netherlands",
  AN: "Netherlands Antilles",
  NC: "New Caledonia",
  NZ: "New Zealand",
  NI: "Nicaragua",
  NE: "Niger",
  NG: "Nigeria",
  NU: "Niue",
  MP: "Northern Mariana Islands",
  KP: "North Korea",
  NO: "Norway",
  OM: "Oman",
  PK: "Pakistan",
  PW: "Palau",
  PS: "Palestine",
  PA: "Panama",
  PG: "Papua New Guinea",
  PY: "Paraguay",
  PE: "Peru",
  PH: "Philippines",
  PN: "Pitcairn",
  PL: "Poland",
  PT: "Portugal",
  PR: "Puerto Rico",
  QA: "Qatar",
  RE: "Reunion",
  RO: "Romania",
  RU: "Russia",
  RW: "Rwanda",
  BL: "Saint Barthelemy",
  WS: "Samoa",
  SM: "San Marino",
  ST: "Sao Tome and Principe",
  SA: "Saudi Arabia",
  SN: "Senegal",
  RS: "Serbia",
  SC: "Seychelles",
  SL: "Sierra Leone",
  SG: "Singapore",
  SX: "Sint Maarten",
  SK: "Slovakia",
  SI: "Slovenia",
  SB: "Solomon Islands",
  SO: "Somalia",
  ZA: "South Africa",
  KR: "South Korea",
  SS: "South Sudan",
  ES: "Spain",
  LK: "Sri Lanka",
  SH: "Saint Helena",
  KN: "Saint Kitts and Nevis",
  LC: "Saint Lucia",
  MF: "Saint Martin",
  PM: "Saint Pierre and Miquelon",
  VC: "Saint Vincent and the Grenadines",
  SD: "Sudan",
  SR: "Suriname",
  SJ: "Svalbard and Jan Mayen",
  SZ: "Swaziland",
  SE: "Sweden",
  CH: "Switzerland",
  SY: "Syria",
  TW: "Taiwan",
  TJ: "Tajikistan",
  TZ: "Tanzania",
  TH: "Thailand",
  TG: "Togo",
  TK: "Tokelau",
  TO: "Tonga",
  TT: "Trinidad and Tobago",
  TN: "Tunisia",
  TR: "Turkey",
  TM: "Turkmenistan",
  TC: "Turks and Caicos Islands",
  TV: "Tuvalu",
  AE: "United Arab Emirates",
  UG: "Uganda",
  GB: "United Kingdom",
  UK: "United Kingdom",
  UA: "Ukraine",
  UY: "Uruguay",
  US: "United States",
  UZ: "Uzbekistan",
  VU: "Vanuatu",
  VA: "Vatican",
  VE: "Venezuela",
  VN: "Vietnam",
  VI: "U.S. Virgin Islands",
  WF: "Wallis and Futuna",
  EH: "Western Sahara",
  YE: "Yemen",
  ZM: "Zambia",
  ZW: "Zimbabwe",
};

// ---------------- JOB CONTROLLER ---------------- //
const jobControllers = new Map();

function createJobController(jobId) {
  const controller = {
    stopped: false,
    paused: false,
  };
  jobControllers.set(jobId, controller);
  return controller;
}

function getJobController(jobId) {
  return jobControllers.get(jobId);
}

function removeJobController(jobId) {
  jobControllers.delete(jobId);
}

// ---------------- UTILS ---------------- //

async function logToAutomation(jobId, level, message, details = null) {
  try {
    await AutomationLog.create({
      job_id: jobId,
      level,
      message,
      details,
    });
    console.log(`[AutomationLog] [${level.toUpperCase()}] ${message}`);
  } catch (err) {
    console.error("Failed to log to automation_logs:", err);
  }
}

async function updateJobProgress(jobId, processed, total, errorCount) {
  try {
    const progress = total > 0 ? Math.round((processed / total) * 100) : 0;
    await AutomationJob.update(
      {
        processed_records: processed,
        error_records: errorCount,
        progress: progress,
      },
      { where: { id: jobId } },
    );
  } catch (err) {
    console.error("Failed to update job progress:", err);
  }
}

function parseLocationFromHq(hq, locations = []) {
  const result = {
    company_city: null,
    company_state: null,
    company_postal_code: null,
    company_country: null,
  };

  if (hq) {
    const parts = hq
      .replace(/\n/g, ",")
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length >= 1) result.company_city = parts[0];
    if (parts.length >= 2) result.company_state = parts[1];
  }

  if (locations && locations.length > 0) {
    const firstLoc = locations[0];
    const parts = firstLoc
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      const last = parts[parts.length - 1].toUpperCase();
      if (COUNTRY_MAP[last]) result.company_country = COUNTRY_MAP[last];

      const statePostal = parts[parts.length - 2];
      const postalMatch = statePostal.match(
        /\b\d{5}(?:-\d{4})?\b|[A-Z]\d[A-Z]\s?\d[A-Z]\d|\b\d{4,6}\b/i,
      );
      if (postalMatch) result.company_postal_code = postalMatch[0];
    }
  }

  return result;
}

function validateAndFixUrl(url) {
  if (!url) return null;

  url = url.trim();
  url = url.replace("http://", "https://");

  if (!url.startsWith("https://")) {
    url = "https://" + url;
  }

  const parsed = url.parse(url);
  if (!parsed.hostname || !parsed.hostname.includes("linkedin.com")) {
    console.log(`Warning: ${url} doesn't appear to be a LinkedIn URL`);
    return null;
  }

  if (!url.includes("/company/") && !url.includes("/school/")) {
    if (parsed.pathname && parsed.pathname.replace(/^\//, "")) {
      url = `https://www.linkedin.com/company/${parsed.pathname.replace(/^\//, "")}`;
    } else {
      console.log(`Warning: ${url} doesn't appear to be a company page`);
      return null;
    }
  }

  return url;
}

// ------------------------------
// Webshare Proxy Manager
// ------------------------------
class WebshareProxyManager {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = "https://proxy.webshare.io/api/v2";
    this.proxyCache = [];
    this.usedProxies = new Set();
    this.failedProxies = new Set();
    this.lastFetchTime = 0;
    this.cacheDuration = 300; // 5 minutes
    this.fetchLock = false;
  }

  getHeaders() {
    return { Authorization: `Token ${this.apiKey}` };
  }

  async fetchProxyList(mode = "direct", limit = 200) {
    let url = `${this.baseUrl}/proxy/list/?mode=${mode}&page=1&page_size=100`;
    const allResults = [];

    while (url && allResults.length < limit) {
      try {
        const res = await axios.get(url, {
          headers: this.getHeaders(),
          timeout: 30000,
        });

        if (res.status !== 200) break;

        const data = res.data;
        allResults.push(...(data.results || []));
        url = data.next;

        if (allResults.length >= limit) break;
      } catch (err) {
        console.error("Webshare API error:", err.message);
        break;
      }
    }
    return allResults.slice(0, limit);
  }

  async refreshCache() {
    if (this.fetchLock) return;
    this.fetchLock = true;

    try {
      const proxyFile = path.join(__dirname, "proxy_cache.json");

      // Check if cache is fresh
      if (fs.existsSync(proxyFile)) {
        const stats = fs.statSync(proxyFile);
        const age = (Date.now() - stats.mtimeMs) / 1000;

        if (age < this.cacheDuration) {
          this.proxyCache = JSON.parse(fs.readFileSync(proxyFile, "utf8"));
          console.log(
            `Loaded ${this.proxyCache.length} proxies from local cache`,
          );
          return;
        }
      }

      console.log("Fetching proxies from Webshare...");
      const proxies = await this.fetchProxyList();

      if (proxies && proxies.length > 0) {
        this.proxyCache = proxies;
        fs.writeFileSync(proxyFile, JSON.stringify(proxies));
        console.log(`Saved ${proxies.length} proxies locally`);
      }
    } finally {
      this.fetchLock = false;
    }
  }

  parseProxy(proxyData) {
    const host = proxyData.proxy_address;
    if (!host) return null;

    let port = proxyData.port;
    if (!port && proxyData.ports) {
      port =
        proxyData.ports.http || proxyData.ports.https || proxyData.ports.socks5;
    }
    if (!port) return null;

    const username = proxyData.username;
    const password = proxyData.password;

    return {
      server: `http://${host}:${port}`,
      username,
      password,
      host,
      port: parseInt(port, 10),
      country: proxyData.country_code || "unknown",
      city: proxyData.city || "unknown",
      key: `${host}:${port}`,
    };
  }

  async getNextProxy() {
    await this.refreshCache();

    if (this.proxyCache.length === 0) {
      console.log("No proxies available from webshare");
      return null;
    }

    const available = [];
    for (const proxy of this.proxyCache) {
      const parsed = this.parseProxy(proxy);
      if (parsed) {
        const key = parsed.key;
        if (!this.usedProxies.has(key) && !this.failedProxies.has(key)) {
          available.push(parsed);
        }
      }
    }

    if (available.length === 0) {
      console.log("No unused proxies available. Resetting used proxies...");
      this.usedProxies.clear();
      return await this.getNextProxy();
    }

    const selected = available[Math.floor(Math.random() * available.length)];
    this.usedProxies.add(selected.key);
    console.log(
      `Selected proxy: ${selected.host}:${selected.port} (${selected.country})`,
    );
    return selected;
  }

  markProxyFailed(proxyInfo) {
    if (proxyInfo) {
      this.failedProxies.add(proxyInfo.key);
      console.log(`Marked proxy ${proxyInfo.host}:${proxyInfo.port} as failed`);
    }
  }

  markProxySuccess(proxyInfo) {
    if (proxyInfo) {
      // Log successful proxy usage
      const logEntry = `${new Date().toISOString()},${proxyInfo.host},${proxyInfo.port},${proxyInfo.country},${proxyInfo.city}\n`;
      fs.appendFileSync("successful_proxies.log", logEntry);
    }
  }

  getProxyStats() {
    return {
      total: this.proxyCache.length,
      used: this.usedProxies.size,
      failed: this.failedProxies.size,
      available:
        this.proxyCache.length -
        this.usedProxies.size -
        this.failedProxies.size,
    };
  }
}

// ------------------------------
// Browser management with proxy rotation
// ------------------------------
async function createBrowserContextWithProxy(proxyInfo) {
  const userAgent = USER_AGENTS[BROWSER_TYPE] || USER_AGENTS["chrome"];
  const browserEngine = BROWSER_TYPE === "firefox" ? firefox : chromium;

  const launchOptions = {
    headless: HEADLESS,
    args: [
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-web-security",
      "--disable-features=IsolateOrigins,site-per-process",
      "--disable-site-isolation-trials",
      "--disable-features=BlockInsecurePrivateNetworkRequests",
      "--disable-features=OutOfBlinkCors",
      "--disable-accelerated-2d-canvas",
      "--disable-gpu",
      "--window-size=1280,720",
      "--disable-notifications",
      "--disable-popup-blocking",
      "--disable-background-timer-throttling",
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding",
      "--disable-webgl",
      "--disable-software-rasterizer",
      "--disable-infobars",
      "--disable-session-crashed-bubble",
      "--disable-features=VizDisplayCompositor",
      "--disable-features=TranslateUI",
      "--no-first-run",
      "--no-default-browser-check",
      "--no-experiments",
      "--ignore-certificate-errors",
    ],
  };

  if (proxyInfo) {
    launchOptions.proxy = {
      server: proxyInfo.server,
      username: proxyInfo.username,
      password: proxyInfo.password,
    };
    console.log(
      `🔌 Using proxy: ${proxyInfo.host}:${proxyInfo.port} (${proxyInfo.country})`,
    );
  }

  if (BROWSER_TYPE === "chrome" || BROWSER_TYPE === "msedge") {
    launchOptions.channel = BROWSER_TYPE;
  }

  let browser;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      browser = await browserEngine.launch(launchOptions);
      break;
    } catch (e) {
      console.log(`Error launching browser: ${e.message}`);
      if (attempt === 2) return { browser: null, context: null };
      await new Promise((r) => setTimeout(r, 2000));
    }
  }

  if (!browser) return { browser: null, context: null };

  const context = await browser.newContext({
    userAgent: userAgent,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: EXTRA_HEADERS,
  });

  // Stealth script
  await context.addInitScript(() => {
    // Override navigator properties
    Object.defineProperty(navigator, "webdriver", { get: () => undefined });
    Object.defineProperty(navigator, "plugins", { get: () => [1, 2, 3, 4, 5] });
    Object.defineProperty(navigator, "languages", {
      get: () => ["en-US", "en"],
    });

    // Add chrome object
    window.chrome = {
      runtime: {},
      loadTimes: function () {},
      csi: function () {},
      app: {},
    };

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({ state: "denied" })
        : originalQuery(parameters);

    // Add connection info
    Object.defineProperty(navigator, "connection", {
      get: () => ({
        downlink: 10,
        effectiveType: "4g",
        rtt: 50,
        saveData: false,
      }),
    });

    // Override screen properties
    Object.defineProperty(window.screen, "availWidth", { get: () => 1920 });
    Object.defineProperty(window.screen, "availHeight", { get: () => 1040 });
    Object.defineProperty(window.screen, "colorDepth", { get: () => 24 });
    Object.defineProperty(window.screen, "pixelDepth", { get: () => 24 });

    // Final cleanup
    delete navigator.__proto__.webdriver;
  });

  // Block unnecessary resources
  await context.route("**/*", (route) => {
    const resourceType = route.request().resourceType();
    if (
      [
        "image",
        "media",
        "font",
        "stylesheet",
        "websocket",
        "manifest",
        "other",
      ].includes(resourceType)
    ) {
      route.abort();
    } else {
      route.continue();
    }
  });

  return { browser, context };
}

async function handleCookieConsent(page) {
  try {
    const cookieSelectors = [
      'button:has-text("Accept")',
      'button:has-text("Accept all")',
      'button:has-text("Accept cookies")',
      'button:has-text("Agree")',
      'button[action="accept"]',
      'button[id*="cookie"]',
      'button[class*="cookie"]',
      'div[class*="cookie"] button',
    ];

    for (const selector of cookieSelectors) {
      try {
        const button = await page.$(selector);
        if (button && (await button.isVisible())) {
          await button.click();
          await page.waitForTimeout(1000);
          console.log("✓ Accepted cookies");
          return true;
        }
      } catch (e) {
        continue;
      }
    }
    return false;
  } catch (e) {
    console.log(`Error handling cookie consent: ${e.message}`);
    return false;
  }
}

async function isLoginWall(page) {
  try {
    // Check if we can see company data
    const companyIndicators = [
      "h1.top-card-layout__title",
      ".org-top-card-summary__title",
      'dd[data-test-id="about-us__industry"]',
      "section.locations",
      ".org-about-us__description",
    ];

    for (const selector of companyIndicators) {
      if (await page.$(selector)) {
        return false;
      }
    }

    // Check for login wall elements
    const loginWallSelectors = [
      'div[data-test-id="sign-in-modal"]',
      ".auth-wall__content",
      'form[action*="login"]',
      'input[name="session_key"]',
      'input[name="session_password"]',
    ];

    for (const selector of loginWallSelectors) {
      if (await page.$(selector)) {
        return true;
      }
    }

    // Check URL
    const currentUrl = page.url();
    if (currentUrl.includes("login") || currentUrl.includes("signup")) {
      return true;
    }

    return false;
  } catch (e) {
    console.log(`Error checking login wall: ${e.message}`);
    return false;
  }
}

async function handlePopups(page) {
  try {
    await page.waitForTimeout(2000);

    // Handle cookie consent
    await handleCookieConsent(page);

    // Check for login wall
    if (await isLoginWall(page)) {
      console.log("⚠ Login wall detected, attempting to bypass...");

      // Try to close login popup
      const closeSelectors = [
        'button[aria-label="Dismiss"]',
        'button[aria-label="Close"]',
        "button.modal__dismiss",
        "button[data-test-modal-close-btn]",
        ".modal__close-icon",
        'button[data-control-name="auth_wall_close"]',
        'button[class*="close"]',
      ];

      for (const selector of closeSelectors) {
        try {
          const closeBtn = await page.$(selector);
          if (closeBtn && (await closeBtn.isVisible())) {
            await closeBtn.click();
            await page.waitForTimeout(2000);
            console.log("✓ Closed login popup");
            if (!(await isLoginWall(page))) {
              return true;
            }
          }
        } catch (e) {
          continue;
        }
      }

      // Try clicking outside
      try {
        await page.mouse.click(10, 10);
        await page.waitForTimeout(2000);
        console.log("✓ Clicked outside popup");
        if (!(await isLoginWall(page))) {
          return true;
        }
      } catch (e) {}

      // Try removing via JS
      try {
        await page.evaluate(() => {
          const popups = document.querySelectorAll(
            '[data-test-id="sign-in-modal"], .modal__overlay, .auth-wall__content',
          );
          popups.forEach((el) => el.remove());
        });
        await page.waitForTimeout(1000);
        console.log("✓ Removed popup via JS");
        if (!(await isLoginWall(page))) {
          return true;
        }
      } catch (e) {}

      return false;
    }

    return true;
  } catch (e) {
    console.log(`Error handling popups: ${e.message}`);
    return false;
  }
}

function extractUrlFromLinkedInRedirect(redirectUrl) {
  try {
    if (redirectUrl.includes("linkedin.com/redir")) {
      const parsed = new URL(redirectUrl);
      const params = new URLSearchParams(parsed.search);
      return params.get("url") || params.get("redirect") || redirectUrl;
    }
    return redirectUrl;
  } catch (e) {
    return redirectUrl;
  }
}

async function extractFullCompanyData(page, url) {
  const data = {
    source_url: url,
    company_name: null,
    about: null,
    website: null,
    industry: null,
    linkedin_employees: null,
    actual_employee_size: null,
    hq: null,
    company_city: null,
    company_state: null,
    company_postal_code: null,
    company_country: null,
    ownership_type: null,
    founded_year: null,
    specialization: null,
    locations_details: null,
    number_of_locations: 0,
    scrape_timestamp: new Date().toISOString(),
    error: null,
  };

  try {
    const popupHandled = await handlePopups(page);
    if (!popupHandled) {
      data.error = "Login wall - could not bypass";
      return data;
    }

    await page.waitForTimeout(3000);

    // Scroll to load content
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);

    // Company Name
    const nameSelectors = [
      "h1.top-card-layout__title",
      "h1.org-top-card-summary__title",
      ".org-top-card-summary__title",
      ".top-card-layout__title",
      "h1",
    ];
    for (const sel of nameSelectors) {
      const el = await page.$(sel);
      if (el) {
        const text = (await el.textContent()).trim();
        if (text && text.length < 200) {
          data.company_name = text;
          break;
        }
      }
    }

    // Employee count
    const employeeSelectors = [
      "li:has(.face-pile) p.face-pile__text",
      ".face-pile__text",
      'a[href*="/search/results/people/"] p',
      'a[data-tracking-control-name*="org-employees"] p',
      "a:has(.face-pile) p",
      'span[data-test-id="view-all-employees-cta"] p',
      'li:has-text("employees") p',
      'li:has-text("employee") p',
    ];
    for (const sel of employeeSelectors) {
      try {
        const el = await page.$(sel);
        if (el) {
          let text = (await el.textContent()).trim();
          if (
            text &&
            (text.toLowerCase().includes("employee") ||
              text.toLowerCase().includes("employees"))
          ) {
            text = text.replace(/\s+/g, " ");
            const onlyNumbers = (text.match(/\d+/g) || []).join("");
            if (onlyNumbers) {
              data.actual_employee_size = onlyNumbers;
              break;
            }
          }
        }
      } catch (e) {}
    }

    // About
    const aboutSelectors = [
      'p[data-test-id="about-us__description"]',
      ".org-about-us__description",
      ".core-section-container__content p",
    ];
    for (const sel of aboutSelectors) {
      const el = await page.$(sel);
      if (el) {
        const text = (await el.textContent()).trim();
        if (text && text.length > 20) {
          data.about = text;
          break;
        }
      }
    }

    // Website - with enhanced extraction
    const websiteSelectors = [
      'dd[data-test-id="about-us__website"] a',
      ".org-about-us__website a",
      'a[data-tracking-control-name="about_website"]',
      "dd.mb4.t-black--light.text-body-medium a",
      'dt:has-text("Website") + dd a',
      'dt:has-text("Website") ~ dd a',
      'dd:has(a[href*="http"]) a',
      'a[href*="http"]:not([href*="linkedin.com"])',
      'a:has-text("http")',
      'dt:has-text("Website") + dd span a',
      'dd span a[href*="http"]',
      'section.org-page-details-module a[href*="http"]',
      '.org-about-us a[href*="http"]',
    ];

    for (const sel of websiteSelectors) {
      try {
        const el = await page.$(sel);
        if (el) {
          let href = await el.getAttribute("href");
          if (href) {
            href = extractUrlFromLinkedInRedirect(href);

            if (
              href &&
              !href.includes("linkedin.com") &&
              !href.includes("bing.com/maps") &&
              !href.includes("google.com/maps") &&
              (href.startsWith("http://") || href.startsWith("https://"))
            ) {
              data.website = href;
              console.log(`Found website: ${href} using selector: ${sel}`);
              break;
            }
          }
        }
      } catch (e) {}
    }

    // Try evaluating on page for more hidden website links
    if (!data.website) {
      data.website = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a[href*="http"]'));
        for (const a of links) {
          const href = a.href;
          if (
            href &&
            !href.includes("linkedin.com") &&
            !href.includes("maps") &&
            !href.includes("google.com") &&
            !href.includes("bing.com")
          ) {
            return href;
          }
        }
        return null;
      });
    }

    // Scoped extraction from "About" section if possible
    const aboutSection = await page.$(
      'section.org-page-details-module, .org-about-us-module, section:has-text("About")',
    );

    // Industry
    const industrySelectors = [
      'dd[data-test-id="about-us__industry"]',
      ".org-about-us__industry dd",
      'dt:has-text("Industry") + dd',
      'dt:has-text("Industry") ~ dd',
    ];
    for (const sel of industrySelectors) {
      const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
      if (el) {
        const text = (await el.textContent()).trim();
        if (text) {
          data.industry = text;
          break;
        }
      }
    }

    // Company size
    const sizeSelectors = [
      'dd[data-test-id="about-us__size"]',
      ".org-about-us__company-size dd",
      'dt:has-text("Company size") + dd',
      'dt:has-text("Company size") ~ dd',
    ];
    for (const sel of sizeSelectors) {
      const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
      if (el) {
        const text = (await el.textContent()).trim();
        if (text) {
          const m = text.match(/([\d,]+-?[\d,]*\+?)/);
          if (m) {
            data.linkedin_employees = m[1].replace(/,/g, "");
          } else {
            data.linkedin_employees = text;
          }
          break;
        }
      }
    }

    // Headquarters
    const hqSelectors = [
      'dd[data-test-id="about-us__headquarters"]',
      ".org-about-us__headquarters dd",
      'dt:has-text("Headquarters") + dd',
      'dt:has-text("Headquarters") ~ dd',
    ];
    for (const sel of hqSelectors) {
      const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
      if (el) {
        const text = (await el.textContent()).trim();
        if (text) {
          data.hq = text;
          break;
        }
      }
    }

    // Type (Ownership)
    const typeSelectors = [
      'dd[data-test-id="about-us__organizationType"]',
      ".org-about-us__organization-type dd",
      'dt:has-text("Type") + dd',
      'dt:has-text("Company type") + dd',
      'dt:has-text("Type") ~ dd',
      'dt:has-text("Company type") ~ dd',
    ];
    for (const sel of typeSelectors) {
      try {
        const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
        if (el) {
          const text = (await el.textContent()).trim();
          // Avoid picking up industry or other common keywords that might leak
          if (
            text &&
            !text.toLowerCase().includes("services") &&
            !text.toLowerCase().includes("industry")
          ) {
            data.ownership_type = text;
            break;
          }
        }
      } catch (e) {}
    }

    // Founded
    const foundedSelectors = [
      'dd[data-test-id="about-us__foundedOn"]',
      ".org-about-us__founded dd",
      'dt:has-text("Founded") + dd',
      'dt:has-text("Founded") ~ dd',
    ];
    for (const sel of foundedSelectors) {
      const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
      if (el) {
        const text = (await el.textContent()).trim();
        if (text) {
          data.founded_year = text;
          break;
        }
      }
    }
    // Specialties
    const specialtiesSelectors = [
      'dd[data-test-id="about-us__specialties"]',
      ".org-about-us__specialties dd",
      'dt:has-text("Specialties") + dd',
      'dt:has-text("Specialties") ~ dd',
    ];
    for (const sel of specialtiesSelectors) {
      const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
      if (el) {
        const text = (await el.textContent()).trim();
        if (text) {
          data.specialization = text;
          break;
        }
      }
    }

    // Locations
    let locations = [];
    const locationSection = await page.$(
      "section.locations, .org-locations-module",
    );
    if (locationSection) {
      const addressDivs = await locationSection.$$(
        'div[id^="address-"], .org-locations-module__location',
      );
      for (const div of addressDivs) {
        const paragraphs = await div.$$("p");
        let addressParts = [];
        for (const p of paragraphs) {
          const text = (await p.textContent()).trim();
          if (text) addressParts.push(text);
        }
        if (addressParts.length > 0) locations.push(addressParts.join(", "));
      }
    }

    if (locations.length > 0) {
      data.locations_details = locations.join("; ");
      data.number_of_locations = locations.length;
    }

    // Clean up whitespace
    for (const key in data) {
      if (typeof data[key] === "string" && data[key]) {
        data[key] = data[key].replace(/\s+/g, " ").trim();
      }
    }

    // Parse location data
    const locationData = parseLocationFromHq(data.hq, locations);
    data.company_city = locationData.company_city;
    data.company_state = locationData.company_state;
    data.company_postal_code = locationData.company_postal_code;
    data.company_country = locationData.company_country;

    return data;
  } catch (e) {
    data.error = e.message;
    return data;
  }
}

async function processCompanyUrl(
  url,
  companyId,
  jobId,
  proxyManager,
  controller,
) {
  // Add HARD STOP at TOP
  if (controller?.stopped) {
    return { success: false, reason: "stopped" };
  }

  let proxyInfo = null;
  if (USE_PROXY && WEBSHARE_API_KEY) {
    proxyInfo = await proxyManager.getNextProxy();
  }

  let { browser, context } = await createBrowserContextWithProxy(proxyInfo);
  if (!browser || !context) {
    if (proxyInfo) await proxyManager.markProxyFailed(proxyInfo);
    await logToAutomation(jobId, "error", `Browser launch failed for ${url}`, {
      companyId,
    });
    return { success: false, reason: "launch_failed" };
  }

  let page = await context.newPage();
  let success = false;
  let reason = "";

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    // Check for stop/pause before each attempt
    if (controller?.stopped) {
      try {
        await browser.close();
      } catch {}
      return { success: false, reason: "stopped" };
    }

    // Handle paused state
    while (controller?.paused) {
      await new Promise((r) => setTimeout(r, 2000));
    }

    try {
      // Verify status before each attempt
      const currentJob = await AutomationJob.findByPk(jobId, {
        attributes: ["status"],
      });
      if (currentJob.status === "stopped" || currentJob.status === "paused") {
        success = false;
        reason = currentJob.status;
        break;
      }

      console.log(`Scraping ${url} (Attempt ${attempt + 1}/${MAX_RETRIES})`);

      const response = await page.goto(url, {
        waitUntil: "commit",
        timeout: NAVIGATION_TIMEOUT,
      });

      // Check for rate limiting
      if (response && response.status() === 999) {
        console.log(`LinkedIn rate limiting (HTTP 999) on ${url}`);
        if (proxyInfo) {
          await proxyManager.markProxyFailed(proxyInfo);
          // Get new proxy for retry
          if (USE_PROXY && WEBSHARE_API_KEY) {
            proxyInfo = await proxyManager.getNextProxy();
            if (proxyInfo) {
              console.log("Got new proxy for retry");
              await browser.close();
              const newBrowser = await createBrowserContextWithProxy(proxyInfo);
              if (newBrowser.browser) {
                browser = newBrowser.browser;
                context = newBrowser.context;
                page = await context.newPage();
              }
            }
          }
        }
        continue;
      }

      if (response && response.status() === 404) {
        await logToAutomation(
          jobId,
          "warning",
          `404 Not Found for URL: ${url}`,
          { companyId },
        );
        success = false;
        reason = "404";
        break;
      }

      const extractedData = await extractFullCompanyData(page, url);

      if (extractedData.error) {
        await logToAutomation(
          jobId,
          "warning",
          `Extraction error: ${extractedData.error} on ${url}`,
          { companyId },
        );
        success = false;
        reason = "error";
        break;
      }

      if (!extractedData.company_name && !extractedData.website) {
        await logToAutomation(
          jobId,
          "warning",
          `No data extracted for URL: ${url}`,
          { companyId },
        );
        success = false;
        reason = "no_data";
        break;
      }

      // Update database
      const updateData = { last_updated: new Date() };

      function addIfValid(field, value) {
        if (
          value !== null &&
          value !== undefined &&
          value !== "" &&
          value !== "null" &&
          value !== "undefined"
        ) {
          updateData[field] = value;
        }
      }

      addIfValid("about", extractedData.about);
      addIfValid("industry", extractedData.industry);
      addIfValid("hq", extractedData.hq);
      addIfValid("specialization", extractedData.specialization);
      addIfValid("linkedin_employees", extractedData.linkedin_employees);
      addIfValid("actual_employee_size", extractedData.actual_employee_size);
      addIfValid("company_city", extractedData.company_city);
      addIfValid("company_state", extractedData.company_state);
      addIfValid("company_country", extractedData.company_country);
      addIfValid("company_postal_code", extractedData.company_postal_code);
      addIfValid("website", extractedData.website);
      addIfValid("ownership_type", extractedData.ownership_type);
      addIfValid("number_of_locations", extractedData.number_of_locations);
      addIfValid("locations_details", extractedData.locations_details);

      if (extractedData.founded_year) {
        const year = parseInt(extractedData.founded_year, 10);
        if (!isNaN(year)) updateData.founded_year = year;
      }

      updateData.company_linkedin_url = url;

      // Remove undefined values
      Object.keys(updateData).forEach(
        (key) => updateData[key] === undefined && delete updateData[key],
      );

      await Company.update(updateData, { where: { id: companyId } });

      // Sync to Elasticsearch
      try {
        await syncCompanyToES(companyId);
      } catch (esErr) {
        console.warn(
          `[Scraper] ES Sync failed for company ${companyId}:`,
          esErr.message,
        );
      }

      await logToAutomation(
        jobId,
        "success",
        `Successfully updated company: ${extractedData.company_name || url}`,
        { companyId },
      );

      if (proxyInfo) await proxyManager.markProxySuccess(proxyInfo);
      success = true;
      break;
    } catch (err) {
      console.log(`Error on attempt ${attempt + 1}: ${err.message}`);

      if (err.name === "TimeoutError") {
        console.log(`Timeout on attempt ${attempt + 1}`);
      }

      if (attempt === MAX_RETRIES - 1) {
        if (proxyInfo) await proxyManager.markProxyFailed(proxyInfo);
        await logToAutomation(
          jobId,
          "error",
          `Failed to scrape ${url}: ${err.message}`,
          { companyId },
        );
        success = false;
        reason = "error";
      } else {
        // Check for stop/pause before retry
        if (controller?.stopped) {
          try {
            await browser.close();
          } catch {}
          return { success: false, reason: "stopped" };
        }

        // Exponential backoff
        const delay = Math.pow(2, attempt) * 5000;
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }

  if (browser) await browser.close();
  return { success, reason };
}

// ---------------- WORKER ---------------- //

async function startWorker() {
  let conn;
  try {
    const amqp = require("amqplib");
    const rabbitUrl = process.env.RABBITMQ_URL || "amqp://localhost";
    conn = await amqp.connect(rabbitUrl);
    const channel = await conn.createChannel();

    console.log(
      `🚀 LinkedIn Scraper Worker started. Listening on ${SCRAPER_QUEUE}`,
    );

    console.log(`[Scraper] Skipping assertQueue (already verified)`);
    // await channel.assertQueue(SCRAPER_QUEUE, { durable: true });
    console.log(`[Scraper] Setting prefetch to 1`);
    channel.prefetch(1);

    console.log(`[Scraper] Registering consumer for ${SCRAPER_QUEUE}`);
    channel.consume(SCRAPER_QUEUE, async (msg) => {
      if (!msg) return;

      const jobRequest = JSON.parse(msg.content.toString());
      const { jobId } = jobRequest;

      const automationJob = await AutomationJob.findByPk(jobId);
      if (!automationJob) {
        console.error(`[Scraper] Job ${jobId} not found in DB`);
        channel.ack(msg);
        return;
      }

      if (
        automationJob.status === "paused" ||
        automationJob.status === "stopped"
      ) {
        console.log(
          `[Scraper] Job ${jobId} is ${automationJob.status}, ignoring message`,
        );
        channel.ack(msg);
        return;
      }

      // Create job controller
      const controller = createJobController(jobId);

      await automationJob.update({
        status: "running",
        last_run_at: new Date(),
      });
      await logToAutomation(
        jobId,
        "info",
        `Job started with concurrency ${automationJob.concurrency}`,
      );

      // Real-time DB status watcher
      const statusWatcher = setInterval(async () => {
        try {
          const jobState = await AutomationJob.findByPk(jobId, {
            attributes: ["status"],
          });

          if (!jobState) return;

          const ctrl = getJobController(jobId);
          if (!ctrl) return;

          if (jobState.status === "stopped") {
            ctrl.stopped = true;
          }

          if (jobState.status === "paused") {
            ctrl.paused = true;
          }

          if (jobState.status === "running") {
            ctrl.paused = false;
          }
        } catch (e) {
          console.error("Status watcher error:", e.message);
        }
      }, 2000);

      let processed = 0;
      let errorCount = 0;
      const currentJobState = await AutomationJob.findByPk(jobId);
      const limit = pLimit(currentJobState.concurrency);

      let proxyManager = null;
      if (USE_PROXY && WEBSHARE_API_KEY) {
        proxyManager = new WebshareProxyManager(WEBSHARE_API_KEY);
      }

      try {
        let hasMore = true;
        while (hasMore) {
          // Check for stop/pause
          const ctrl = getJobController(jobId);
          if (!ctrl || ctrl.stopped) {
            console.log(`[Scraper] Job ${jobId} stopped`);
            break;
          }

          if (ctrl.paused) {
            console.log(`[Scraper] Job ${jobId} paused... waiting`);
            await new Promise((r) => setTimeout(r, 3000));
            continue;
          }

          // Re-check job status at start of each batch
          const currentJobState = await AutomationJob.findByPk(jobId);
          if (!currentJobState || currentJobState.status !== "running") {
            console.log(
              `[Scraper] Job ${jobId} status is ${currentJobState?.status}, exiting loop`,
            );
            break;
          }

          // Fetch next batch of companies that haven't been updated recently
          console.log(
            `[Scraper] Fetching next batch of companies for Job ${jobId}...`,
          );
          const [companies] = await pool.query(
            "SELECT id, company_linkedin_url FROM companies WHERE company_linkedin_url IS NOT NULL AND company_linkedin_url LIKE '%linkedin.com/company/%' AND (last_updated IS NULL OR last_updated < DATE_SUB(NOW(), INTERVAL 1 DAY)) ORDER BY id ASC LIMIT 100",
          );
          console.log(
            `[Scraper] Found ${companies?.length || 0} companies to process`,
          );

          if (companies.length === 0) {
            console.log("[Scraper] No more companies to process");
            hasMore = false;
            break;
          }

          const tasks = companies.map((company) =>
            limit(async () => {
              // Check for stop/pause before each company
              const ctrl = getJobController(jobId);
              if (!ctrl || ctrl.stopped) return;

              while (ctrl.paused) {
                await new Promise((r) => setTimeout(r, 2000));
              }

              const result = await processCompanyUrl(
                company.company_linkedin_url,
                company.id,
                jobId,
                proxyManager,
                ctrl,
              );

              processed++;
              if (!result.success && result.reason !== "404") {
                errorCount++;
              }

              if (processed % 5 === 0) {
                await updateJobProgress(jobId, processed, 1000, errorCount); // Using 1000 as a placeholder or real count
              }
            }),
          );

          await Promise.all(tasks);

          // Small delay between batches to be nice to the DB/Proxy
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }

        const finalStatus = (await AutomationJob.findByPk(jobId)).status;
        const ctrl = getJobController(jobId);

        if (ctrl?.stopped) {
          await AutomationJob.update(
            { status: "stopped" },
            { where: { id: jobId } },
          );
        } else if (finalStatus === "running") {
          await AutomationJob.update(
            { status: "idle" },
            { where: { id: jobId } },
          );
        }
      } catch (err) {
        console.error(`[Scraper] Fatal error in job ${jobId}:`, err);
        await AutomationJob.update(
          { status: "failed" },
          { where: { id: jobId } },
        );
        await logToAutomation(
          jobId,
          "error",
          `Job failed with fatal error: ${err.message}`,
        );
      } finally {
        // Cleanup
        clearInterval(statusWatcher);
        removeJobController(jobId);
        channel.ack(msg);
      }
    });

    process.once("SIGINT", async () => {
      if (conn) await conn.close();
      process.exit(0);
    });
    process.once("SIGTERM", async () => {
      if (conn) await conn.close();
      process.exit(0);
    });
  } catch (err) {
    console.error("[Scraper-Worker] Error setting up queue:", err.message);
    setTimeout(() => startWorker(), 5000);
  }
}

if (require.main === module) {
  startWorker().catch((err) => {
    console.error("Scraper Worker Error:", err);
    process.exit(1);
  });
}

module.exports = {
  WebshareProxyManager,
  createBrowserContextWithProxy,
  extractFullCompanyData,
  validateAndFixUrl,
  handlePopups,
  USE_PROXY,
  WEBSHARE_API_KEY,
};

// require("dotenv").config();
// const { chromium, firefox } = require("playwright");
// const pool = require("../config/dbPool");
// const { AutomationJob, AutomationLog, Company } = require("../models");
// const { syncCompanyToES } = require("../services/esSync");
// const AmqpConnection = require("../config/amqp");
// const pLimit = require("p-limit");
// const si = require("systeminformation");
// const path = require("path");
// const fs = require("fs");
// const axios = require("axios");
// const url = require("url");
// let SHOULD_STOP = false;

// // ---------------- CONFIG ---------------- //
// const SCRAPER_QUEUE = "linkedin_scraper_queue";
// const WEBSHARE_API_KEY = process.env.WEBSHARE_API_KEY;
// const HEADLESS = process.env.HEADLESS !== "false";
// const BROWSER_TYPE = process.env.BROWSER_TYPE || "firefox";
// const USE_PROXY = process.env.USE_PROXY === "true";
// const ROTATE_PROXIES_PER_REQUEST = true;
// const MAX_RETRIES = 3;
// const NAVIGATION_TIMEOUT = 45000;
// const PAGE_TIMEOUT = 30000;
// const MIN_DELAY = 2;
// const MAX_DELAY = 9;

// // Browser fingerprinting protection
// const EXTRA_HEADERS = {
//   "Accept-Language": "en-US,en;q=0.9",
//   Accept:
//     "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
//   "Accept-Encoding": "gzip, deflate, br",
//   DNT: "1",
//   Connection: "keep-alive",
//   "Upgrade-Insecure-Requests": "1",
//   "Sec-Fetch-Dest": "document",
//   "Sec-Fetch-Mode": "navigate",
//   "Sec-Fetch-Site": "none",
//   "Sec-Fetch-User": "?1",
//   "Cache-Control": "max-age=0",
// };

// const USER_AGENTS = {
//   chrome:
//     "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
//   firefox:
//     "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0",
// };

// // Country code mapping
// const COUNTRY_MAP = {
//   AF: "Afghanistan",
//   AL: "Albania",
//   DZ: "Algeria",
//   AS: "American Samoa",
//   AD: "Andorra",
//   AO: "Angola",
//   AI: "Anguilla",
//   AQ: "Antarctica",
//   AG: "Antigua and Barbuda",
//   AR: "Argentina",
//   AM: "Armenia",
//   AW: "Aruba",
//   AU: "Australia",
//   AT: "Austria",
//   AZ: "Azerbaijan",
//   BS: "Bahamas",
//   BH: "Bahrain",
//   BD: "Bangladesh",
//   BB: "Barbados",
//   BY: "Belarus",
//   BE: "Belgium",
//   BZ: "Belize",
//   BJ: "Benin",
//   BM: "Bermuda",
//   BT: "Bhutan",
//   BO: "Bolivia",
//   BA: "Bosnia and Herzegovina",
//   BW: "Botswana",
//   BR: "Brazil",
//   IO: "British Indian Ocean Territory",
//   VG: "British Virgin Islands",
//   BN: "Brunei",
//   BG: "Bulgaria",
//   BF: "Burkina Faso",
//   MM: "Myanmar",
//   BI: "Burundi",
//   KH: "Cambodia",
//   CM: "Cameroon",
//   CA: "Canada",
//   CV: "Cape Verde",
//   KY: "Cayman Islands",
//   CF: "Central African Republic",
//   TD: "Chad",
//   CL: "Chile",
//   CN: "China",
//   CX: "Christmas Island",
//   CC: "Cocos Islands",
//   CO: "Colombia",
//   KM: "Comoros",
//   CG: "Republic of the Congo",
//   CD: "Democratic Republic of the Congo",
//   CK: "Cook Islands",
//   CR: "Costa Rica",
//   HR: "Croatia",
//   CU: "Cuba",
//   CW: "Curacao",
//   CY: "Cyprus",
//   CZ: "Czech Republic",
//   DK: "Denmark",
//   DJ: "Djibouti",
//   DM: "Dominica",
//   DO: "Dominican Republic",
//   TL: "East Timor",
//   EC: "Ecuador",
//   EG: "Egypt",
//   SV: "El Salvador",
//   GQ: "Equatorial Guinea",
//   ER: "Eritrea",
//   EE: "Estonia",
//   ET: "Ethiopia",
//   FK: "Falkland Islands",
//   FO: "Faroe Islands",
//   FJ: "Fiji",
//   FI: "Finland",
//   FR: "France",
//   PF: "French Polynesia",
//   GA: "Gabon",
//   GM: "Gambia",
//   GE: "Georgia",
//   DE: "Germany",
//   GH: "Ghana",
//   GI: "Gibraltar",
//   GR: "Greece",
//   GL: "Greenland",
//   GD: "Grenada",
//   GU: "Guam",
//   GT: "Guatemala",
//   GG: "Guernsey",
//   GN: "Guinea",
//   GW: "Guinea-Bissau",
//   GY: "Guyana",
//   HT: "Haiti",
//   HN: "Honduras",
//   HK: "Hong Kong",
//   HU: "Hungary",
//   IS: "Iceland",
//   IN: "India",
//   ID: "Indonesia",
//   IR: "Iran",
//   IQ: "Iraq",
//   IE: "Ireland",
//   IM: "Isle of Man",
//   IL: "Israel",
//   IT: "Italy",
//   CI: "Ivory Coast",
//   JM: "Jamaica",
//   JP: "Japan",
//   JE: "Jersey",
//   JO: "Jordan",
//   KZ: "Kazakhstan",
//   KE: "Kenya",
//   KI: "Kiribati",
//   XK: "Kosovo",
//   KW: "Kuwait",
//   KG: "Kyrgyzstan",
//   LA: "Laos",
//   LV: "Latvia",
//   LB: "Lebanon",
//   LS: "Lesotho",
//   LR: "Liberia",
//   LY: "Libya",
//   LI: "Liechtenstein",
//   LT: "Lithuania",
//   LU: "Luxembourg",
//   MO: "Macau",
//   MK: "Macedonia",
//   MG: "Madagascar",
//   MW: "Malawi",
//   MY: "Malaysia",
//   MV: "Maldives",
//   ML: "Mali",
//   MT: "Malta",
//   MH: "Marshall Islands",
//   MR: "Mauritania",
//   MU: "Mauritius",
//   YT: "Mayotte",
//   MX: "Mexico",
//   FM: "Micronesia",
//   MD: "Moldova",
//   MC: "Monaco",
//   MN: "Mongolia",
//   ME: "Montenegro",
//   MS: "Montserrat",
//   MA: "Morocco",
//   MZ: "Mozambique",
//   NA: "Namibia",
//   NR: "Nauru",
//   NP: "Nepal",
//   NL: "Netherlands",
//   AN: "Netherlands Antilles",
//   NC: "New Caledonia",
//   NZ: "New Zealand",
//   NI: "Nicaragua",
//   NE: "Niger",
//   NG: "Nigeria",
//   NU: "Niue",
//   MP: "Northern Mariana Islands",
//   KP: "North Korea",
//   NO: "Norway",
//   OM: "Oman",
//   PK: "Pakistan",
//   PW: "Palau",
//   PS: "Palestine",
//   PA: "Panama",
//   PG: "Papua New Guinea",
//   PY: "Paraguay",
//   PE: "Peru",
//   PH: "Philippines",
//   PN: "Pitcairn",
//   PL: "Poland",
//   PT: "Portugal",
//   PR: "Puerto Rico",
//   QA: "Qatar",
//   RE: "Reunion",
//   RO: "Romania",
//   RU: "Russia",
//   RW: "Rwanda",
//   BL: "Saint Barthelemy",
//   WS: "Samoa",
//   SM: "San Marino",
//   ST: "Sao Tome and Principe",
//   SA: "Saudi Arabia",
//   SN: "Senegal",
//   RS: "Serbia",
//   SC: "Seychelles",
//   SL: "Sierra Leone",
//   SG: "Singapore",
//   SX: "Sint Maarten",
//   SK: "Slovakia",
//   SI: "Slovenia",
//   SB: "Solomon Islands",
//   SO: "Somalia",
//   ZA: "South Africa",
//   KR: "South Korea",
//   SS: "South Sudan",
//   ES: "Spain",
//   LK: "Sri Lanka",
//   SH: "Saint Helena",
//   KN: "Saint Kitts and Nevis",
//   LC: "Saint Lucia",
//   MF: "Saint Martin",
//   PM: "Saint Pierre and Miquelon",
//   VC: "Saint Vincent and the Grenadines",
//   SD: "Sudan",
//   SR: "Suriname",
//   SJ: "Svalbard and Jan Mayen",
//   SZ: "Swaziland",
//   SE: "Sweden",
//   CH: "Switzerland",
//   SY: "Syria",
//   TW: "Taiwan",
//   TJ: "Tajikistan",
//   TZ: "Tanzania",
//   TH: "Thailand",
//   TG: "Togo",
//   TK: "Tokelau",
//   TO: "Tonga",
//   TT: "Trinidad and Tobago",
//   TN: "Tunisia",
//   TR: "Turkey",
//   TM: "Turkmenistan",
//   TC: "Turks and Caicos Islands",
//   TV: "Tuvalu",
//   AE: "United Arab Emirates",
//   UG: "Uganda",
//   GB: "United Kingdom",
//   UK: "United Kingdom",
//   UA: "Ukraine",
//   UY: "Uruguay",
//   US: "United States",
//   UZ: "Uzbekistan",
//   VU: "Vanuatu",
//   VA: "Vatican",
//   VE: "Venezuela",
//   VN: "Vietnam",
//   VI: "U.S. Virgin Islands",
//   WF: "Wallis and Futuna",
//   EH: "Western Sahara",
//   YE: "Yemen",
//   ZM: "Zambia",
//   ZW: "Zimbabwe",
// };

// // ---------------- UTILS ---------------- //

// const jobControllers = new Map();

// function createJobController(jobId) {
//   const controller = {
//     stopped: false,
//     paused: false,
//   };
//   jobControllers.set(jobId, controller);
//   return controller;
// }

// function getJobController(jobId) {
//   return jobControllers.get(jobId);
// }

// function removeJobController(jobId) {
//   jobControllers.delete(jobId);
// }

// async function logToAutomation(jobId, level, message, details = null) {
//   try {
//     await AutomationLog.create({
//       job_id: jobId,
//       level,
//       message,
//       details,
//     });
//     console.log(`[AutomationLog] [${level.toUpperCase()}] ${message}`);
//   } catch (err) {
//     console.error("Failed to log to automation_logs:", err);
//   }
// }

// async function updateJobProgress(jobId, processed, total, errorCount) {
//   try {
//     const progress = total > 0 ? Math.round((processed / total) * 100) : 0;
//     await AutomationJob.update(
//       {
//         processed_records: processed,
//         error_records: errorCount,
//         progress: progress,
//       },
//       { where: { id: jobId } },
//     );
//   } catch (err) {
//     console.error("Failed to update job progress:", err);
//   }
// }

// function parseLocationFromHq(hq, locations = []) {
//   const result = {
//     company_city: null,
//     company_state: null,
//     company_postal_code: null,
//     company_country: null,
//   };

//   if (hq) {
//     const parts = hq
//       .replace(/\n/g, ",")
//       .split(",")
//       .map((p) => p.trim())
//       .filter(Boolean);
//     if (parts.length >= 1) result.company_city = parts[0];
//     if (parts.length >= 2) result.company_state = parts[1];
//   }

//   if (locations && locations.length > 0) {
//     const firstLoc = locations[0];
//     const parts = firstLoc
//       .split(",")
//       .map((p) => p.trim())
//       .filter(Boolean);
//     if (parts.length >= 2) {
//       const last = parts[parts.length - 1].toUpperCase();
//       if (COUNTRY_MAP[last]) result.company_country = COUNTRY_MAP[last];

//       const statePostal = parts[parts.length - 2];
//       const postalMatch = statePostal.match(
//         /\b\d{5}(?:-\d{4})?\b|[A-Z]\d[A-Z]\s?\d[A-Z]\d|\b\d{4,6}\b/i,
//       );
//       if (postalMatch) result.company_postal_code = postalMatch[0];
//     }
//   }

//   return result;
// }

// function validateAndFixUrl(url) {
//   if (!url) return null;

//   url = url.trim();
//   url = url.replace("http://", "https://");

//   if (!url.startsWith("https://")) {
//     url = "https://" + url;
//   }

//   const parsed = url.parse(url);
//   if (!parsed.hostname || !parsed.hostname.includes("linkedin.com")) {
//     console.log(`Warning: ${url} doesn't appear to be a LinkedIn URL`);
//     return null;
//   }

//   if (!url.includes("/company/") && !url.includes("/school/")) {
//     if (parsed.pathname && parsed.pathname.replace(/^\//, "")) {
//       url = `https://www.linkedin.com/company/${parsed.pathname.replace(/^\//, "")}`;
//     } else {
//       console.log(`Warning: ${url} doesn't appear to be a company page`);
//       return null;
//     }
//   }

//   return url;
// }

// // ------------------------------
// // Webshare Proxy Manager
// // ------------------------------
// class WebshareProxyManager {
//   constructor(apiKey) {
//     this.apiKey = apiKey;
//     this.baseUrl = "https://proxy.webshare.io/api/v2";
//     this.proxyCache = [];
//     this.usedProxies = new Set();
//     this.failedProxies = new Set();
//     this.lastFetchTime = 0;
//     this.cacheDuration = 300; // 5 minutes
//     this.fetchLock = false;
//   }

//   getHeaders() {
//     return { Authorization: `Token ${this.apiKey}` };
//   }

//   async fetchProxyList(mode = "direct", limit = 200) {
//     let url = `${this.baseUrl}/proxy/list/?mode=${mode}&page=1&page_size=100`;
//     const allResults = [];

//     while (url && allResults.length < limit) {
//       try {
//         const res = await axios.get(url, {
//           headers: this.getHeaders(),
//           timeout: 30000,
//         });

//         if (res.status !== 200) break;

//         const data = res.data;
//         allResults.push(...(data.results || []));
//         url = data.next;

//         if (allResults.length >= limit) break;
//       } catch (err) {
//         console.error("Webshare API error:", err.message);
//         break;
//       }
//     }
//     return allResults.slice(0, limit);
//   }

//   async refreshCache() {
//     if (this.fetchLock) return;
//     this.fetchLock = true;

//     try {
//       const proxyFile = path.join(__dirname, "proxy_cache.json");

//       // Check if cache is fresh
//       if (fs.existsSync(proxyFile)) {
//         const stats = fs.statSync(proxyFile);
//         const age = (Date.now() - stats.mtimeMs) / 1000;

//         if (age < this.cacheDuration) {
//           this.proxyCache = JSON.parse(fs.readFileSync(proxyFile, "utf8"));
//           console.log(
//             `Loaded ${this.proxyCache.length} proxies from local cache`,
//           );
//           return;
//         }
//       }

//       console.log("Fetching proxies from Webshare...");
//       const proxies = await this.fetchProxyList();

//       if (proxies && proxies.length > 0) {
//         this.proxyCache = proxies;
//         fs.writeFileSync(proxyFile, JSON.stringify(proxies));
//         console.log(`Saved ${proxies.length} proxies locally`);
//       }
//     } finally {
//       this.fetchLock = false;
//     }
//   }

//   parseProxy(proxyData) {
//     const host = proxyData.proxy_address;
//     if (!host) return null;

//     let port = proxyData.port;
//     if (!port && proxyData.ports) {
//       port =
//         proxyData.ports.http || proxyData.ports.https || proxyData.ports.socks5;
//     }
//     if (!port) return null;

//     const username = proxyData.username;
//     const password = proxyData.password;

//     return {
//       server: `http://${host}:${port}`,
//       username,
//       password,
//       host,
//       port: parseInt(port, 10),
//       country: proxyData.country_code || "unknown",
//       city: proxyData.city || "unknown",
//       key: `${host}:${port}`,
//     };
//   }

//   async getNextProxy() {
//     await this.refreshCache();

//     if (this.proxyCache.length === 0) {
//       console.log("No proxies available from webshare");
//       return null;
//     }

//     const available = [];
//     for (const proxy of this.proxyCache) {
//       const parsed = this.parseProxy(proxy);
//       if (parsed) {
//         const key = parsed.key;
//         if (!this.usedProxies.has(key) && !this.failedProxies.has(key)) {
//           available.push(parsed);
//         }
//       }
//     }

//     if (available.length === 0) {
//       console.log("No unused proxies available. Resetting used proxies...");
//       this.usedProxies.clear();
//       return await this.getNextProxy();
//     }

//     const selected = available[Math.floor(Math.random() * available.length)];
//     this.usedProxies.add(selected.key);
//     console.log(
//       `Selected proxy: ${selected.host}:${selected.port} (${selected.country})`,
//     );
//     return selected;
//   }

//   markProxyFailed(proxyInfo) {
//     if (proxyInfo) {
//       this.failedProxies.add(proxyInfo.key);
//       console.log(`Marked proxy ${proxyInfo.host}:${proxyInfo.port} as failed`);
//     }
//   }

//   markProxySuccess(proxyInfo) {
//     if (proxyInfo) {
//       // Log successful proxy usage
//       const logEntry = `${new Date().toISOString()},${proxyInfo.host},${proxyInfo.port},${proxyInfo.country},${proxyInfo.city}\n`;
//       fs.appendFileSync("successful_proxies.log", logEntry);
//     }
//   }

//   getProxyStats() {
//     return {
//       total: this.proxyCache.length,
//       used: this.usedProxies.size,
//       failed: this.failedProxies.size,
//       available:
//         this.proxyCache.length -
//         this.usedProxies.size -
//         this.failedProxies.size,
//     };
//   }
// }

// // ------------------------------
// // Browser management with proxy rotation
// // ------------------------------
// async function createBrowserContextWithProxy(proxyInfo) {
//   const userAgent = USER_AGENTS[BROWSER_TYPE] || USER_AGENTS["chrome"];
//   const browserEngine = BROWSER_TYPE === "firefox" ? firefox : chromium;

//   const launchOptions = {
//     headless: HEADLESS,
//     args: [
//       "--disable-blink-features=AutomationControlled",
//       "--disable-dev-shm-usage",
//       "--no-sandbox",
//       "--disable-setuid-sandbox",
//       "--disable-web-security",
//       "--disable-features=IsolateOrigins,site-per-process",
//       "--disable-site-isolation-trials",
//       "--disable-features=BlockInsecurePrivateNetworkRequests",
//       "--disable-features=OutOfBlinkCors",
//       "--disable-accelerated-2d-canvas",
//       "--disable-gpu",
//       "--window-size=1280,720",
//       "--disable-notifications",
//       "--disable-popup-blocking",
//       "--disable-background-timer-throttling",
//       "--disable-backgrounding-occluded-windows",
//       "--disable-renderer-backgrounding",
//       "--disable-webgl",
//       "--disable-software-rasterizer",
//       "--disable-infobars",
//       "--disable-session-crashed-bubble",
//       "--disable-features=VizDisplayCompositor",
//       "--disable-features=TranslateUI",
//       "--no-first-run",
//       "--no-default-browser-check",
//       "--no-experiments",
//       "--ignore-certificate-errors",
//     ],
//   };

//   if (proxyInfo) {
//     launchOptions.proxy = {
//       server: proxyInfo.server,
//       username: proxyInfo.username,
//       password: proxyInfo.password,
//     };
//     console.log(
//       `🔌 Using proxy: ${proxyInfo.host}:${proxyInfo.port} (${proxyInfo.country})`,
//     );
//   }

//   if (BROWSER_TYPE === "chrome" || BROWSER_TYPE === "msedge") {
//     launchOptions.channel = BROWSER_TYPE;
//   }

//   let browser;
//   for (let attempt = 0; attempt < 3; attempt++) {
//     try {
//       browser = await browserEngine.launch(launchOptions);
//       break;
//     } catch (e) {
//       console.log(`Error launching browser: ${e.message}`);
//       if (attempt === 2) return { browser: null, context: null };
//       await new Promise((r) => setTimeout(r, 2000));
//     }
//   }

//   if (!browser) return { browser: null, context: null };

//   const context = await browser.newContext({
//     userAgent: userAgent,
//     viewport: { width: 1280, height: 720 },
//     ignoreHTTPSErrors: true,
//     extraHTTPHeaders: EXTRA_HEADERS,
//   });

//   // Stealth script
//   await context.addInitScript(() => {
//     // Override navigator properties
//     Object.defineProperty(navigator, "webdriver", { get: () => undefined });
//     Object.defineProperty(navigator, "plugins", { get: () => [1, 2, 3, 4, 5] });
//     Object.defineProperty(navigator, "languages", {
//       get: () => ["en-US", "en"],
//     });

//     // Add chrome object
//     window.chrome = {
//       runtime: {},
//       loadTimes: function () {},
//       csi: function () {},
//       app: {},
//     };

//     // Override permissions
//     const originalQuery = window.navigator.permissions.query;
//     window.navigator.permissions.query = (parameters) =>
//       parameters.name === "notifications"
//         ? Promise.resolve({ state: "denied" })
//         : originalQuery(parameters);

//     // Add connection info
//     Object.defineProperty(navigator, "connection", {
//       get: () => ({
//         downlink: 10,
//         effectiveType: "4g",
//         rtt: 50,
//         saveData: false,
//       }),
//     });

//     // Override screen properties
//     Object.defineProperty(window.screen, "availWidth", { get: () => 1920 });
//     Object.defineProperty(window.screen, "availHeight", { get: () => 1040 });
//     Object.defineProperty(window.screen, "colorDepth", { get: () => 24 });
//     Object.defineProperty(window.screen, "pixelDepth", { get: () => 24 });

//     // Final cleanup
//     delete navigator.__proto__.webdriver;
//   });

//   // Block unnecessary resources
//   await context.route("**/*", (route) => {
//     const resourceType = route.request().resourceType();
//     if (
//       [
//         "image",
//         "media",
//         "font",
//         "stylesheet",
//         "websocket",
//         "manifest",
//         "other",
//       ].includes(resourceType)
//     ) {
//       route.abort();
//     } else {
//       route.continue();
//     }
//   });

//   return { browser, context };
// }

// async function handleCookieConsent(page) {
//   try {
//     const cookieSelectors = [
//       'button:has-text("Accept")',
//       'button:has-text("Accept all")',
//       'button:has-text("Accept cookies")',
//       'button:has-text("Agree")',
//       'button[action="accept"]',
//       'button[id*="cookie"]',
//       'button[class*="cookie"]',
//       'div[class*="cookie"] button',
//     ];

//     for (const selector of cookieSelectors) {
//       try {
//         const button = await page.$(selector);
//         if (button && (await button.isVisible())) {
//           await button.click();
//           await page.waitForTimeout(1000);
//           console.log("✓ Accepted cookies");
//           return true;
//         }
//       } catch (e) {
//         continue;
//       }
//     }
//     return false;
//   } catch (e) {
//     console.log(`Error handling cookie consent: ${e.message}`);
//     return false;
//   }
// }

// async function isLoginWall(page) {
//   try {
//     // Check if we can see company data
//     const companyIndicators = [
//       "h1.top-card-layout__title",
//       ".org-top-card-summary__title",
//       'dd[data-test-id="about-us__industry"]',
//       "section.locations",
//       ".org-about-us__description",
//     ];

//     for (const selector of companyIndicators) {
//       if (await page.$(selector)) {
//         return false;
//       }
//     }

//     // Check for login wall elements
//     const loginWallSelectors = [
//       'div[data-test-id="sign-in-modal"]',
//       ".auth-wall__content",
//       'form[action*="login"]',
//       'input[name="session_key"]',
//       'input[name="session_password"]',
//     ];

//     for (const selector of loginWallSelectors) {
//       if (await page.$(selector)) {
//         return true;
//       }
//     }

//     // Check URL
//     const currentUrl = page.url();
//     if (currentUrl.includes("login") || currentUrl.includes("signup")) {
//       return true;
//     }

//     return false;
//   } catch (e) {
//     console.log(`Error checking login wall: ${e.message}`);
//     return false;
//   }
// }

// async function handlePopups(page) {
//   try {
//     await page.waitForTimeout(2000);

//     // Handle cookie consent
//     await handleCookieConsent(page);

//     // Check for login wall
//     if (await isLoginWall(page)) {
//       console.log("⚠ Login wall detected, attempting to bypass...");

//       // Try to close login popup
//       const closeSelectors = [
//         'button[aria-label="Dismiss"]',
//         'button[aria-label="Close"]',
//         "button.modal__dismiss",
//         "button[data-test-modal-close-btn]",
//         ".modal__close-icon",
//         'button[data-control-name="auth_wall_close"]',
//         'button[class*="close"]',
//       ];

//       for (const selector of closeSelectors) {
//         try {
//           const closeBtn = await page.$(selector);
//           if (closeBtn && (await closeBtn.isVisible())) {
//             await closeBtn.click();
//             await page.waitForTimeout(2000);
//             console.log("✓ Closed login popup");
//             if (!(await isLoginWall(page))) {
//               return true;
//             }
//           }
//         } catch (e) {
//           continue;
//         }
//       }

//       // Try clicking outside
//       try {
//         await page.mouse.click(10, 10);
//         await page.waitForTimeout(2000);
//         console.log("✓ Clicked outside popup");
//         if (!(await isLoginWall(page))) {
//           return true;
//         }
//       } catch (e) {}

//       // Try removing via JS
//       try {
//         await page.evaluate(() => {
//           const popups = document.querySelectorAll(
//             '[data-test-id="sign-in-modal"], .modal__overlay, .auth-wall__content',
//           );
//           popups.forEach((el) => el.remove());
//         });
//         await page.waitForTimeout(1000);
//         console.log("✓ Removed popup via JS");
//         if (!(await isLoginWall(page))) {
//           return true;
//         }
//       } catch (e) {}

//       return false;
//     }

//     return true;
//   } catch (e) {
//     console.log(`Error handling popups: ${e.message}`);
//     return false;
//   }
// }

// function extractUrlFromLinkedInRedirect(redirectUrl) {
//   try {
//     if (redirectUrl.includes("linkedin.com/redir")) {
//       const parsed = new URL(redirectUrl);
//       const params = new URLSearchParams(parsed.search);
//       return params.get("url") || params.get("redirect") || redirectUrl;
//     }
//     return redirectUrl;
//   } catch (e) {
//     return redirectUrl;
//   }
// }

// async function extractFullCompanyData(page, url) {
//   const data = {
//     source_url: url,
//     company_name: null,
//     about: null,
//     website: null,
//     industry: null,
//     linkedin_employees: null,
//     actual_employee_size: null,
//     hq: null,
//     company_city: null,
//     company_state: null,
//     company_postal_code: null,
//     company_country: null,
//     ownership_type: null,
//     founded_year: null,
//     specialization: null,
//     locations_details: null,
//     number_of_locations: 0,
//     scrape_timestamp: new Date().toISOString(),
//     error: null,
//   };

//   try {
//     const popupHandled = await handlePopups(page);
//     if (!popupHandled) {
//       data.error = "Login wall - could not bypass";
//       return data;
//     }

//     await page.waitForTimeout(3000);

//     // Scroll to load content
//     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
//     await page.waitForTimeout(2000);

//     // Company Name
//     const nameSelectors = [
//       "h1.top-card-layout__title",
//       "h1.org-top-card-summary__title",
//       ".org-top-card-summary__title",
//       ".top-card-layout__title",
//       "h1",
//     ];
//     for (const sel of nameSelectors) {
//       const el = await page.$(sel);
//       if (el) {
//         const text = (await el.textContent()).trim();
//         if (text && text.length < 200) {
//           data.company_name = text;
//           break;
//         }
//       }
//     }

//     // Employee count
//     const employeeSelectors = [
//       "li:has(.face-pile) p.face-pile__text",
//       ".face-pile__text",
//       'a[href*="/search/results/people/"] p',
//       'a[data-tracking-control-name*="org-employees"] p',
//       "a:has(.face-pile) p",
//       'span[data-test-id="view-all-employees-cta"] p',
//       'li:has-text("employees") p',
//       'li:has-text("employee") p',
//     ];
//     for (const sel of employeeSelectors) {
//       try {
//         const el = await page.$(sel);
//         if (el) {
//           let text = (await el.textContent()).trim();
//           if (
//             text &&
//             (text.toLowerCase().includes("employee") ||
//               text.toLowerCase().includes("employees"))
//           ) {
//             text = text.replace(/\s+/g, " ");
//             const onlyNumbers = (text.match(/\d+/g) || []).join("");
//             if (onlyNumbers) {
//               data.actual_employee_size = onlyNumbers;
//               break;
//             }
//           }
//         }
//       } catch (e) {}
//     }

//     // About
//     const aboutSelectors = [
//       'p[data-test-id="about-us__description"]',
//       ".org-about-us__description",
//       ".core-section-container__content p",
//     ];
//     for (const sel of aboutSelectors) {
//       const el = await page.$(sel);
//       if (el) {
//         const text = (await el.textContent()).trim();
//         if (text && text.length > 20) {
//           data.about = text;
//           break;
//         }
//       }
//     }

//     // Website - with enhanced extraction
//     const websiteSelectors = [
//       'dd[data-test-id="about-us__website"] a',
//       ".org-about-us__website a",
//       'a[data-tracking-control-name="about_website"]',
//       "dd.mb4.t-black--light.text-body-medium a",
//       'dt:has-text("Website") + dd a',
//       'dt:has-text("Website") ~ dd a',
//       'dd:has(a[href*="http"]) a',
//       'a[href*="http"]:not([href*="linkedin.com"])',
//       'a:has-text("http")',
//       'dt:has-text("Website") + dd span a',
//       'dd span a[href*="http"]',
//       'section.org-page-details-module a[href*="http"]',
//       '.org-about-us a[href*="http"]',
//     ];

//     for (const sel of websiteSelectors) {
//       try {
//         const el = await page.$(sel);
//         if (el) {
//           let href = await el.getAttribute("href");
//           if (href) {
//             href = extractUrlFromLinkedInRedirect(href);

//             if (
//               href &&
//               !href.includes("linkedin.com") &&
//               !href.includes("bing.com/maps") &&
//               !href.includes("google.com/maps") &&
//               (href.startsWith("http://") || href.startsWith("https://"))
//             ) {
//               data.website = href;
//               console.log(`Found website: ${href} using selector: ${sel}`);
//               break;
//             }
//           }
//         }
//       } catch (e) {}
//     }

//     // Try evaluating on page for more hidden website links
//     if (!data.website) {
//       data.website = await page.evaluate(() => {
//         const links = Array.from(document.querySelectorAll('a[href*="http"]'));
//         for (const a of links) {
//           const href = a.href;
//           if (
//             href &&
//             !href.includes("linkedin.com") &&
//             !href.includes("maps") &&
//             !href.includes("google.com") &&
//             !href.includes("bing.com")
//           ) {
//             return href;
//           }
//         }
//         return null;
//       });
//     }

//     // Scoped extraction from "About" section if possible
//     const aboutSection = await page.$(
//       'section.org-page-details-module, .org-about-us-module, section:has-text("About")',
//     );

//     // Industry
//     const industrySelectors = [
//       'dd[data-test-id="about-us__industry"]',
//       ".org-about-us__industry dd",
//       'dt:has-text("Industry") + dd',
//       'dt:has-text("Industry") ~ dd',
//     ];
//     for (const sel of industrySelectors) {
//       const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
//       if (el) {
//         const text = (await el.textContent()).trim();
//         if (text) {
//           data.industry = text;
//           break;
//         }
//       }
//     }

//     // Company size
//     const sizeSelectors = [
//       'dd[data-test-id="about-us__size"]',
//       ".org-about-us__company-size dd",
//       'dt:has-text("Company size") + dd',
//       'dt:has-text("Company size") ~ dd',
//     ];
//     for (const sel of sizeSelectors) {
//       const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
//       if (el) {
//         const text = (await el.textContent()).trim();
//         if (text) {
//           const m = text.match(/([\d,]+-?[\d,]*\+?)/);
//           if (m) {
//             data.linkedin_employees = m[1].replace(/,/g, "");
//           } else {
//             data.linkedin_employees = text;
//           }
//           break;
//         }
//       }
//     }

//     // Headquarters
//     const hqSelectors = [
//       'dd[data-test-id="about-us__headquarters"]',
//       ".org-about-us__headquarters dd",
//       'dt:has-text("Headquarters") + dd',
//       'dt:has-text("Headquarters") ~ dd',
//     ];
//     for (const sel of hqSelectors) {
//       const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
//       if (el) {
//         const text = (await el.textContent()).trim();
//         if (text) {
//           data.hq = text;
//           break;
//         }
//       }
//     }

//     // Type (Ownership)
//     const typeSelectors = [
//       'dd[data-test-id="about-us__organizationType"]',
//       ".org-about-us__organization-type dd",
//       'dt:has-text("Type") + dd',
//       'dt:has-text("Company type") + dd',
//       'dt:has-text("Type") ~ dd',
//       'dt:has-text("Company type") ~ dd',
//     ];
//     for (const sel of typeSelectors) {
//       try {
//         const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
//         if (el) {
//           const text = (await el.textContent()).trim();
//           // Avoid picking up industry or other common keywords that might leak
//           if (
//             text &&
//             !text.toLowerCase().includes("services") &&
//             !text.toLowerCase().includes("industry")
//           ) {
//             data.ownership_type = text;
//             break;
//           }
//         }
//       } catch (e) {}
//     }

//     // Founded
//     const foundedSelectors = [
//       'dd[data-test-id="about-us__foundedOn"]',
//       ".org-about-us__founded dd",
//       'dt:has-text("Founded") + dd',
//       'dt:has-text("Founded") ~ dd',
//     ];
//     for (const sel of foundedSelectors) {
//       const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
//       if (el) {
//         const text = (await el.textContent()).trim();
//         if (text) {
//           data.founded_year = text;
//           break;
//         }
//       }
//     }
//     // Specialties
//     const specialtiesSelectors = [
//       'dd[data-test-id="about-us__specialties"]',
//       ".org-about-us__specialties dd",
//       'dt:has-text("Specialties") + dd',
//       'dt:has-text("Specialties") ~ dd',
//     ];
//     for (const sel of specialtiesSelectors) {
//       const el = aboutSection ? await aboutSection.$(sel) : await page.$(sel);
//       if (el) {
//         const text = (await el.textContent()).trim();
//         if (text) {
//           data.specialization = text;
//           break;
//         }
//       }
//     }

//     // Locations
//     let locations = [];
//     const locationSection = await page.$(
//       "section.locations, .org-locations-module",
//     );
//     if (locationSection) {
//       const addressDivs = await locationSection.$$(
//         'div[id^="address-"], .org-locations-module__location',
//       );
//       for (const div of addressDivs) {
//         const paragraphs = await div.$$("p");
//         let addressParts = [];
//         for (const p of paragraphs) {
//           const text = (await p.textContent()).trim();
//           if (text) addressParts.push(text);
//         }
//         if (addressParts.length > 0) locations.push(addressParts.join(", "));
//       }
//     }

//     if (locations.length > 0) {
//       data.locations_details = locations.join("; ");
//       data.number_of_locations = locations.length;
//     }

//     // Clean up whitespace
//     for (const key in data) {
//       if (typeof data[key] === "string" && data[key]) {
//         data[key] = data[key].replace(/\s+/g, " ").trim();
//       }
//     }

//     // Parse location data
//     const locationData = parseLocationFromHq(data.hq, locations);
//     data.company_city = locationData.company_city;
//     data.company_state = locationData.company_state;
//     data.company_postal_code = locationData.company_postal_code;
//     data.company_country = locationData.company_country;

//     return data;
//   } catch (e) {
//     data.error = e.message;
//     return data;
//   }
// }

// async function processCompanyUrl(url, companyId, jobId, proxyManager) {
//   let proxyInfo = null;
//   if (USE_PROXY && WEBSHARE_API_KEY) {
//     proxyInfo = await proxyManager.getNextProxy();
//   }

//   const { browser, context } = await createBrowserContextWithProxy(proxyInfo);
//   if (!browser || !context) {
//     if (proxyInfo) await proxyManager.markProxyFailed(proxyInfo);
//     await logToAutomation(jobId, "error", `Browser launch failed for ${url}`, {
//       companyId,
//     });
//     return { success: false, reason: "launch_failed" };
//   }

//   const page = await context.newPage();
//   let success = false;
//   let reason = "";

//   for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
//     try {
//       // Verify status before each attempt
//       const currentJob = await AutomationJob.findByPk(jobId, {
//         attributes: ["status"],
//       });
//       if (currentJob.status === "stopped" || currentJob.status === "paused") {
//         success = false;
//         reason = currentJob.status;
//         break;
//       }

//       console.log(`Scraping ${url} (Attempt ${attempt + 1}/${MAX_RETRIES})`);

//       const response = await page.goto(url, {
//         waitUntil: "commit",
//         timeout: NAVIGATION_TIMEOUT,
//       });

//       // Check for rate limiting
//       if (response && response.status() === 999) {
//         console.log(`LinkedIn rate limiting (HTTP 999) on ${url}`);
//         if (proxyInfo) {
//           await proxyManager.markProxyFailed(proxyInfo);
//           // Get new proxy for retry
//           if (USE_PROXY && WEBSHARE_API_KEY) {
//             proxyInfo = await proxyManager.getNextProxy();
//             if (proxyInfo) {
//               console.log("Got new proxy for retry");
//               await browser.close();
//               const newBrowser = await createBrowserContextWithProxy(proxyInfo);
//               if (newBrowser.browser) {
//                 browser = newBrowser.browser;
//                 context = newBrowser.context;
//                 page = await context.newPage();
//               }
//             }
//           }
//         }
//         continue;
//       }

//       if (response && response.status() === 404) {
//         await logToAutomation(
//           jobId,
//           "warning",
//           `404 Not Found for URL: ${url}`,
//           { companyId },
//         );
//         success = false;
//         reason = "404";
//         break;
//       }

//       const extractedData = await extractFullCompanyData(page, url);

//       if (extractedData.error) {
//         await logToAutomation(
//           jobId,
//           "warning",
//           `Extraction error: ${extractedData.error} on ${url}`,
//           { companyId },
//         );
//         success = false;
//         reason = "error";
//         break;
//       }

//       if (!extractedData.company_name && !extractedData.website) {
//         await logToAutomation(
//           jobId,
//           "warning",
//           `No data extracted for URL: ${url}`,
//           { companyId },
//         );
//         success = false;
//         reason = "no_data";
//         break;
//       }

//       // Update database
//       const updateData = { last_updated: new Date() };

//       function addIfValid(field, value) {
//         if (
//           value !== null &&
//           value !== undefined &&
//           value !== "" &&
//           value !== "null" &&
//           value !== "undefined"
//         ) {
//           updateData[field] = value;
//         }
//       }

//       addIfValid("about", extractedData.about);
//       addIfValid("industry", extractedData.industry);
//       addIfValid("hq", extractedData.hq);
//       addIfValid("specialization", extractedData.specialization);
//       addIfValid("linkedin_employees", extractedData.linkedin_employees);
//       addIfValid("actual_employee_size", extractedData.actual_employee_size);
//       addIfValid("company_city", extractedData.company_city);
//       addIfValid("company_state", extractedData.company_state);
//       addIfValid("company_country", extractedData.company_country);
//       addIfValid("company_postal_code", extractedData.company_postal_code);
//       addIfValid("website", extractedData.website);
//       addIfValid("ownership_type", extractedData.ownership_type);
//       addIfValid("number_of_locations", extractedData.number_of_locations);
//       addIfValid("locations_details", extractedData.locations_details);

//       if (extractedData.founded_year) {
//         const year = parseInt(extractedData.founded_year, 10);
//         if (!isNaN(year)) updateData.founded_year = year;
//       }

//       updateData.company_linkedin_url = url;

//       // Remove undefined values
//       Object.keys(updateData).forEach(
//         (key) => updateData[key] === undefined && delete updateData[key],
//       );

//       await Company.update(updateData, { where: { id: companyId } });

//       // Sync to Elasticsearch
//       try {
//         await syncCompanyToES(companyId);
//       } catch (esErr) {
//         console.warn(
//           `[Scraper] ES Sync failed for company ${companyId}:`,
//           esErr.message,
//         );
//       }

//       await logToAutomation(
//         jobId,
//         "success",
//         `Successfully updated company: ${extractedData.company_name || url}`,
//         { companyId },
//       );

//       if (proxyInfo) await proxyManager.markProxySuccess(proxyInfo);
//       success = true;
//       break;
//     } catch (err) {
//       console.log(`Error on attempt ${attempt + 1}: ${err.message}`);

//       if (err.name === "TimeoutError") {
//         console.log(`Timeout on attempt ${attempt + 1}`);
//       }

//       if (attempt === MAX_RETRIES - 1) {
//         if (proxyInfo) await proxyManager.markProxyFailed(proxyInfo);
//         await logToAutomation(
//           jobId,
//           "error",
//           `Failed to scrape ${url}: ${err.message}`,
//           { companyId },
//         );
//         success = false;
//         reason = "error";
//       } else {
//         // Exponential backoff
//         const delay = Math.pow(2, attempt) * 5000;
//         await new Promise((r) => setTimeout(r, delay));
//       }
//     }
//   }

//   if (browser) await browser.close();
//   return { success, reason };
// }

// // ---------------- WORKER ---------------- //

// async function startWorker() {
//   let conn;
//   try {
//     const amqp = require("amqplib");
//     const rabbitUrl = process.env.RABBITMQ_URL || "amqp://localhost";
//     conn = await amqp.connect(rabbitUrl);
//     const channel = await conn.createChannel();

//     console.log(
//       `🚀 LinkedIn Scraper Worker started. Listening on ${SCRAPER_QUEUE}`,
//     );

//     console.log(`[Scraper] Skipping assertQueue (already verified)`);
//     // await channel.assertQueue(SCRAPER_QUEUE, { durable: true });
//     console.log(`[Scraper] Setting prefetch to 1`);
//     channel.prefetch(1);

//     console.log(`[Scraper] Registering consumer for ${SCRAPER_QUEUE}`);
//     channel.consume(SCRAPER_QUEUE, async (msg) => {
//       if (!msg) return;

//       const jobRequest = JSON.parse(msg.content.toString());
//       const { jobId } = jobRequest;

//       const automationJob = await AutomationJob.findByPk(jobId);
//       if (!automationJob) {
//         console.error(`[Scraper] Job ${jobId} not found in DB`);
//         channel.ack(msg);
//         return;
//       }

//       if (
//         automationJob.status === "paused" ||
//         automationJob.status === "stopped"
//       ) {
//         console.log(
//           `[Scraper] Job ${jobId} is ${automationJob.status}, ignoring message`,
//         );
//         channel.ack(msg);
//         return;
//       }

//       await automationJob.update({
//         status: "running",
//         last_run_at: new Date(),
//       });
//       await logToAutomation(
//         jobId,
//         "info",
//         `Job started with concurrency ${automationJob.concurrency}`,
//       );

//       let processed = 0;
//       let errorCount = 0;
//       const currentJobState = await AutomationJob.findByPk(jobId);
//       const limit = pLimit(currentJobState.concurrency);

//       let proxyManager = null;
//       if (USE_PROXY && WEBSHARE_API_KEY) {
//         proxyManager = new WebshareProxyManager(WEBSHARE_API_KEY);
//       }

//       try {
//         let hasMore = true;
//         while (hasMore) {
//           // Re-check job status at start of each batch
//           const currentJobState = await AutomationJob.findByPk(jobId);
//           if (!currentJobState || currentJobState.status !== "running") {
//             console.log(`[Scraper] Job ${jobId} status is ${currentJobState?.status}, exiting loop`);
//             break;
//           }

//           // Fetch next batch of companies that haven't been updated recently
//           console.log(`[Scraper] Fetching next batch of companies for Job ${jobId}...`);
//         const [companies] = await pool.query(
//           "SELECT id, company_linkedin_url FROM companies WHERE company_linkedin_url IS NOT NULL AND company_linkedin_url LIKE '%linkedin.com/company/%' AND (last_updated IS NULL OR last_updated < DATE_SUB(NOW(), INTERVAL 1 DAY)) ORDER BY id ASC LIMIT 100",
//         );
//         console.log(`[Scraper] Found ${companies?.length || 0} companies to process`);

//           if (companies.length === 0) {
//             console.log("[Scraper] No more companies to process");
//             hasMore = false;
//             break;
//           }

//           // Update total records (optional, but gives a sense of remaining work)
//           // For simplicity, we just keep the total from DB or 1000
//           // const [totalRes] = await pool.query("SELECT COUNT(*) as count FROM companies WHERE company_linkedin_url IS NOT NULL");
//           // await currentJobState.update({ total_records: totalRes[0].count });

//           const tasks = companies.map((company) =>
//             limit(async () => {
//               // Internal status check before each company
//               const innerJob = await AutomationJob.findByPk(jobId, { attributes: ["status"] });
//               if (innerJob.status !== "running") {
//                 return;
//               }

//               const result = await processCompanyUrl(
//                 company.company_linkedin_url,
//                 company.id,
//                 jobId,
//                 proxyManager,
//               );

//               processed++;
//               if (!result.success && result.reason !== "404") {
//                 errorCount++;
//               }

//               if (processed % 5 === 0) {
//                 await updateJobProgress(jobId, processed, 1000, errorCount); // Using 1000 as a placeholder or real count
//               }
//             }),
//           );

//           await Promise.all(tasks);

//           // Small delay between batches to be nice to the DB/Proxy
//           await new Promise(resolve => setTimeout(resolve, 2000));
//         }

//         const finalStatus = (await AutomationJob.findByPk(jobId)).status;
//         const ctrl = getJobController(jobId);

//         if (ctrl?.stopped) {
//           await AutomationJob.update(
//             { status: "stopped" },
//             { where: { id: jobId } },
//           );
//         } else if (finalStatus === "running") {
//           await AutomationJob.update(
//             { status: "idle" },
//             { where: { id: jobId } },
//           );
//         }
//       } catch (err) {
//         console.error(`[Scraper] Fatal error in job ${jobId}:`, err);
//         await AutomationJob.update({ status: "failed" }, { where: { id: jobId } });
//         await logToAutomation(
//           jobId,
//           "error",
//           `Job failed with fatal error: ${err.message}`,
//         );
//       } finally {
//         channel.ack(msg);
//       }
//     });

//     process.once("SIGINT", async () => {
//       if (conn) await conn.close();
//       process.exit(0);
//     });
//     process.once("SIGTERM", async () => {
//       if (conn) await conn.close();
//       process.exit(0);
//     });
//   } catch (err) {
//     console.error("[Scraper-Worker] Error setting up queue:", err.message);
//     setTimeout(() => startWorker(), 5000);
//   }
// }

// if (require.main === module) {
//   startWorker().catch((err) => {
//     console.error("Scraper Worker Error:", err);
//     process.exit(1);
//   });
// }

// module.exports = {
//   WebshareProxyManager,
//   createBrowserContextWithProxy,
//   extractFullCompanyData,
//   validateAndFixUrl,
//   handlePopups,
//   USE_PROXY,
//   WEBSHARE_API_KEY,
// };
