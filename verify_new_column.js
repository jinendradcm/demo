const mysql = require('mysql2/promise');
const { Client } = require("@elastic/elasticsearch");
require('dotenv').config({ path: './backend/.env' });

async function verify() {
  console.log('--- Verifying MySQL Column ---');
  try {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT || 3306
    });

    const [columns] = await connection.query("SHOW COLUMNS FROM companies LIKE 'number_of_locations'");
    if (columns.length > 0) {
      console.log('✅ Column number_of_locations exists in MySQL.');
      console.log('Details:', columns[0]);
    } else {
      console.error('❌ Column number_of_locations DOES NOT exist in MySQL.');
      console.log('Please run: npx sequelize-cli db:migrate');
    }
    await connection.end();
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
      console.log('Please run: node backend/resetCompaniesIndex.js');
    }
  } catch (err) {
    console.error('❌ Error checking ES:', err.message);
  }
}

verify().then(() => process.exit(0)).catch(err => {
    console.error(err);
    process.exit(1);
});
