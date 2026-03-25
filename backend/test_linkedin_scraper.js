// test-scraper.js
require("dotenv").config();
const { chromium, firefox } = require("playwright");
const path = require("path");
const fs = require("fs");

// Import the functions correctly from your main scraper
const scraper = require("./workers/linkedinScraperWorker"); // Adjusted path

// Destructure the imported functions
const {
    WebshareProxyManager,
    createBrowserContextWithProxy,
    extractFullCompanyData,
    validateAndFixUrl,
    handlePopups,
    USE_PROXY,
    WEBSHARE_API_KEY
} = scraper;

// Test configuration
const TEST_URLS = [
  { url: "https://www.linkedin.com/company/automotive-lease-packaging", id: 1 },
];

const OUTPUT_DIR = "./test-results";
const DEBUG_DIR = path.join(OUTPUT_DIR, "debug");

// Create output directories
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
if (!fs.existsSync(DEBUG_DIR)) fs.mkdirSync(DEBUG_DIR, { recursive: true });

// Test results tracking
const testResults = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    startTime: new Date().toISOString(),
    endTime: null,
    results: []
};

async function runTests() {
    console.log("\n🧪 Starting LinkedIn Scraper Tests");
    console.log("====================================\n");

    for (const { url, id } of TEST_URLS) {
        console.log(`\n🔍 Testing: ${url} (ID: ${id})`);
        await testDataExtraction(url);
        // Add delay between tests
        await new Promise((r) => setTimeout(r, 3000));
    }

    testResults.endTime = new Date().toISOString();
    printSummary();
}

async function testDataExtraction(url) {
    console.log(`🔍 Testing: ${url}`);
    
    let proxyInfo = null;
    if (USE_PROXY && WEBSHARE_API_KEY) {
        const proxyManager = new WebshareProxyManager(WEBSHARE_API_KEY);
        proxyInfo = await proxyManager.getNextProxy();
    }

    const { browser, context } = await createBrowserContextWithProxy(proxyInfo);
    if (!browser || !context) {
        console.log("  ❌ Failed to launch browser");
        testResults.failed++;
        return;
    }

    const page = await context.newPage();

    try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
        const data = await extractFullCompanyData(page, url);

        console.log("\n✅ EXTRACTED DATA:");
        console.log("------------------------------------");
        console.log(`🔗 source_url:           ${data.source_url}`);
        console.log(`🏢 company_name:         ${data.company_name}`);
        console.log(`📝 about:                ${data.about ? data.about.substring(0, 100) + '...' : 'N/A'}`);
        console.log(`🌐 website:              ${data.website}`);
        console.log(`🏗️ industry:             ${data.industry}`);
        console.log(`👥 linkedin_employees:   ${data.linkedin_employees}`);
        console.log(`📊 actual_employee_size: ${data.actual_employee_size}`);
        console.log(`📍 hq:                   ${data.hq}`);
        console.log(`🏙️ company_city:         ${data.company_city}`);
        console.log(`🗺️ company_state:        ${data.company_state}`);
        console.log(`📮 company_postal_code:  ${data.company_postal_code}`);
        console.log(`🌍 company_country:      ${data.company_country}`);
        console.log(`🏢 ownership_type:       ${data.ownership_type}`);
        console.log(`📅 founded_year:         ${data.founded_year}`);
        console.log(`✨ specialization:       ${data.specialization}`);
        console.log(`📍 locations_details:    ${data.locations_details ? data.locations_details.substring(0, 100) + '...' : 'N/A'}`);
        console.log(`🔢 number_of_locations:  ${data.number_of_locations}`);
        console.log(`🕒 scrape_timestamp:     ${data.scrape_timestamp}`);
        console.log(`❌ error:                ${data.error}`);
        console.log("------------------------------------\n");

        testResults.passed++;
    } catch (error) {
        console.log(`  ❌ Error: ${error.message}`);
        testResults.failed++;
    } finally {
        await browser.close();
        testResults.total++;
    }
}

function printSummary() {
    console.log("====================================");
    console.log("📊 SUMMARY");
    console.log(`Total:  ${testResults.total}`);
    console.log(`Passed: ${testResults.passed}`);
    console.log(`Failed: ${testResults.failed}`);
    console.log("====================================\n");
}

runTests().catch(console.error);

module.exports = { runTests };