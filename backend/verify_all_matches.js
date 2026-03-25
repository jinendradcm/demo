const pool = require('./config/dbPool');

async function checkFix() {
  try {
    const [rows] = await pool.query(`
      SELECT 
        id,
        company_name, 
        industry,
        company_city, 
        ownership_type, 
        number_of_locations, 
        hq, 
        last_updated
      FROM companies 
      WHERE company_name = 'Automotive Lease Packaging'
      ORDER BY last_updated DESC
    `);
    console.log(JSON.stringify(rows, null, 2));
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

checkFix();
