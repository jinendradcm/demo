const pool = require('./config/dbPool');
const { Client } = require("@elastic/elasticsearch");

async function verify() {
  console.log('--- Verifying MySQL Column ---');
  try {
    const [columns] = await pool.query("SHOW COLUMNS FROM companies LIKE 'number_of_locations'");
    if (columns.length > 0) {
      console.log('✅ Column number_of_locations exists in MySQL.');
      console.log('Details:', columns[0]);
    } else {
      console.error('❌ Column number_of_locations DOES NOT exist in MySQL.');
    }
  } catch (err) {
    console.error('❌ Error checking MySQL:', err.message);
  }

  console.log('\n--- Verifying Elasticsearch Mapping ---');
  const esClient = new Client({
    node: process.env.ELASTIC_URL || "http://localhost:9201",
    auth: {
      username: process.env.ELASTIC_USER || "elastic",
      password: process.env.ELASTIC_PASS || "changeme",
    },
    tls: { rejectUnauthorized: false },
  });

  try {
    const mapping = await esClient.indices.getMapping({ index: 'companies' });
    const props = mapping.companies.mappings.properties;
    if (props.number_of_locations) {
      console.log('✅ number_of_locations exists in ES mapping.');
      console.log('Details:', props.number_of_locations);
    } else {
      console.error('❌ number_of_locations DOES NOT exist in ES mapping.');
    }
  } catch (err) {
    console.error('❌ Error checking ES:', err.message);
  }
}

verify().then(() => process.exit(0)).catch(err => {
    console.error(err);
    process.exit(1);
});
