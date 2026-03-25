const pool = require('./config/dbPool');

async function test() {
  try {
    const [rows] = await pool.query('SELECT id, export_name, processed_records, total_records, status FROM exports LIMIT 10');
    console.log(JSON.stringify(rows, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

test();
