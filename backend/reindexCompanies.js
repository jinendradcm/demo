// scripts/reindexCompanies.js
const pool = require("./config/dbPool");
const { bulkIndexCompanies } = require("./services/esSync");
const pLimit = require("p-limit");

const ES_CHUNK_SIZE = 5000;
const DB_BATCH_SIZE = 5000;

async function reindexCompanies() {
  const [[{ total }]] = await pool.query(
    "SELECT COUNT(*) AS total FROM companies"
  );
  console.log(`Total companies: ${total}`);

  const limit = pLimit(2); // DB concurrency

  for (let offset = 0; offset < total; offset += DB_BATCH_SIZE) {
    const [rows] = await pool.query(
      "SELECT * FROM companies ORDER BY id ASC LIMIT ? OFFSET ?",
      [DB_BATCH_SIZE, offset]
    );

    console.log(`Indexing ${rows.length} companies (offset ${offset})`);

    // you can chunk again for ES if you want, but bulkIndexCompanies already does it
    await bulkIndexCompanies(rows);
  }

  console.log("Reindex complete");
}

reindexCompanies()
  .then(() => {
    console.log("Done");
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
