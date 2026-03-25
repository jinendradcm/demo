const pool = require('./config/dbPool');

async function checkFix() {
  try {
    const [rows] = await pool.query(`
      SELECT *
      FROM companies 
      WHERE company_name = 'Automotive Lease Packaging'
    `);
    console.log(JSON.stringify(rows, null, 2));
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

checkFix();
