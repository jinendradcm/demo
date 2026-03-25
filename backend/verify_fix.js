const pool = require('./config/dbPool');

async function checkFix() {
  try {
    const [rows] = await pool.query(`
      SELECT 
        company_name, 
        industry,
        company_city, 
        ownership_type, 
        number_of_locations, 
        hq, 
        locations_details,
        last_updated
      FROM companies 
      WHERE company_name LIKE '%Automotive Lease Packaging%' 
      LIMIT 1
    `);
    console.log(JSON.stringify(rows, null, 2));
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

checkFix();
