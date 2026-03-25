const pool = require('./config/dbPool');

async function findCompany() {
  try {
    const [rows] = await pool.query("SELECT id, company_name, company_linkedin_url FROM companies WHERE company_name LIKE '%Automotive Lease Packaging%' LIMIT 1");
    console.log(JSON.stringify(rows, null, 2));
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

findCompany();
