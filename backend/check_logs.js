const pool = require('./config/dbPool');

async function checkLogs() {
  try {
    const [rows] = await pool.query(`
      SELECT * FROM automation_logs 
      WHERE job_id = 2 
      ORDER BY created_at DESC 
      LIMIT 20
    `);
    console.log(JSON.stringify(rows, null, 2));
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}

checkLogs();
