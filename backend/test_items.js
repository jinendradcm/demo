const pool = require('./config/dbPool');

async function test() {
  try {
    const [rows] = await pool.query('SELECT export_id, record_id, record_type FROM export_items WHERE export_id IN (6,7,8,9,10)');
    console.log(JSON.stringify(rows, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

test();
