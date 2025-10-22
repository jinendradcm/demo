// loadTest.js
import axios from "axios";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { performance } from "perf_hooks";
import os from "os";
import * as tough from "tough-cookie"; // ✅ Correct ESM import
import { wrapper } from "axios-cookiejar-support";

// ------------------- Config -------------------
const BASE_URL = "http://localhost:5000/api";
const REPORT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "loadtest_reports");
if (!fs.existsSync(REPORT_DIR)) fs.mkdirSync(REPORT_DIR);

const LOGIN_CREDENTIALS = {
  email: "sathya01.dcm@gmail.com", // <-- update
  password: "Demand@786",          // <-- update
};

// Correct API endpoints for your app.js routes
const ENDPOINTS = [
  "/user/people",
  "/user/companies",
  "./exports", // match /api/exports route
];

const CONCURRENCY = 100;

// ------------------- Axios + Cookie Jar -------------------
const cookieJar = new tough.CookieJar();
const client = wrapper(axios.create({ jar: cookieJar, withCredentials: true }));

// ------------------- Login & Fetch CSRF -------------------
async function loginAndFetchTokens() {
  console.log("🔐 Logging in...");

  // 1️⃣ Login (no CSRF needed for login)
  const loginRes = await client.post(`${BASE_URL}/auth/login`, LOGIN_CREDENTIALS);
  const accessToken = loginRes.data.accessToken || loginRes.data.token;
  if (!accessToken) throw new Error("Login failed: No token returned");

  // 2️⃣ Fetch CSRF token (cookie automatically sent)
  const csrfRes = await client.get(`${BASE_URL}/csrf-token`);
  const csrfToken = csrfRes.data.csrfToken;
  if (!csrfToken) throw new Error("Failed to fetch CSRF token");

  console.log("✅ Login successful and CSRF fetched");
  return { accessToken, csrfToken };
}

// ------------------- Test Endpoint -------------------
async function testEndpoint(endpoint, headers) {
  const results = [];
  const tasks = [];

  for (let i = 0; i < CONCURRENCY; i++) {
    tasks.push(
      (async () => {
        const start = performance.now();
        try {
          const res = await client.get(`${BASE_URL}${endpoint}`, { headers });
          const latency = performance.now() - start;
          results.push({
            endpoint,
            status: res.status,
            latency,
            timestamp: new Date().toISOString(),
          });
        } catch (err) {
          const latency = performance.now() - start;
          results.push({
            endpoint,
            status: err.response?.status || 0,
            error: err.message,
            latency,
            timestamp: new Date().toISOString(),
          });
        }
      })()
    );
  }

  await Promise.all(tasks);

  const avgLatency = results.reduce((a, b) => a + b.latency, 0) / results.length;
  const successCount = results.filter((r) => r.status >= 200 && r.status < 300).length;
  const failCount = results.length - successCount;

  console.log(
    `✅ ${successCount} succeeded | ❌ ${failCount} failed | ⏱️ Avg latency: ${avgLatency.toFixed(2)} ms`
  );

  return results;
}

// ------------------- Main -------------------
(async () => {
  console.log(`🚀 Starting full concurrency test (${CONCURRENCY} per endpoint)\n`);

  try {
    const { accessToken, csrfToken } = await loginAndFetchTokens();

    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "x-csrf-token": csrfToken,
    };

    const allResults = [];

    for (const endpoint of ENDPOINTS) {
      console.log(`⚡ Running ${CONCURRENCY} requests → ${endpoint}`);
      const results = await testEndpoint(endpoint, headers);
      allResults.push(...results);
    }

    // ------------------- Save results -------------------
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const jsonPath = path.join(REPORT_DIR, `loadtest_results_${timestamp}.json`);
    const csvPath = path.join(REPORT_DIR, `loadtest_results_${timestamp}.csv`);

    fs.writeFileSync(jsonPath, JSON.stringify(allResults, null, 2));

    const csvHeader = "endpoint,status,latency_ms,timestamp,error" + os.EOL;
    const csvData = allResults
      .map(
        (r) =>
          `${r.endpoint},${r.status},${r.latency.toFixed(2)},${r.timestamp},"${r.error || ""}"`
      )
      .join(os.EOL);

    fs.writeFileSync(csvPath, csvHeader + csvData);

    console.log(`\n📁 Results saved:\n- ${jsonPath}\n- ${csvPath}`);
    console.log("🏁 Load test complete!");
  } catch (err) {
    console.error("❌ Load test failed:", err);
  }
})();
