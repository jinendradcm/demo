const pool = require('./config/dbPool');

async function test() {
  try {
    const [rows] = await pool.query('SELECT export_id, event_type, message, created_at FROM export_logs WHERE export_id IN (6,7,8,9,10) ORDER BY created_at DESC');
    console.log(JSON.stringify(rows, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

test();
