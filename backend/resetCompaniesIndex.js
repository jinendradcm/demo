// scripts/resetCompaniesIndex.js
//This deletes and recreates the Elasticsearch companies index.
const { Client } = require("@elastic/elasticsearch");

const esClient = new Client({
  node: process.env.ELASTIC_URL || "https://localhost:9200",
  auth: {
    username: process.env.ELASTIC_USER || "dcm",
    password: process.env.ELASTIC_PASS || "DCM@123"
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function resetCompaniesIndex() {
  const indexName = "companies";

  const exists = await esClient.indices.exists({ index: indexName });

  if (exists) {
    console.log(`Deleting index: ${indexName}`);
    await esClient.indices.delete({ index: indexName });
  }

  console.log(`Creating index: ${indexName}`);
  await esClient.indices.create({
    index: indexName,
    body: {
      mappings: {
        properties: {
          id: { type: "integer" },
          website: { type: "keyword" },
          company_name: { type: "text" },
          sub_industry: { type: "keyword" },
          industry: { type: "keyword" },
          founded_year: { type: "integer" },
          company_city: { type: "keyword" },
          company_state: { type: "keyword" },
          company_postal_code: { type: "keyword" },
          company_country: { type: "keyword" },
          company_linkedin_url: { type: "keyword" },
          twitter_url: { type: "keyword" },
          facebook_url: { type: "keyword" },
          locations_details: { type: "keyword" },
          number_of_locations: { type: "integer" },
          about: { type: "text" },
          sic_codes: { type: "keyword" },
          naics: { type: "keyword" },
          hq: { type: "keyword" },
          associated_websites: { type: "keyword" },
          associated_names: { type: "text" },
          technology_spent: { type: "keyword" },
          web_technology_spent: { type: "keyword" },
          tech_stack: { type: "text" },
          ownership_type: { type: "keyword" },
          last_updated: { type: "date" },
          product_based: { type: "keyword" },
          industry_served: { type: "keyword" },
          specialization: { type: "text" },

          // 🔴 Important: make this a string
          linkedin_employees: { type: "keyword" },

          actual_employee_size: { type: "keyword" },
          row_hash: { type: "keyword" },
          createdAt: { type: "date" },
          updatedAt: { type: "date" }
        }
      }
    }
  });

  console.log("Index created successfully");
}

resetCompaniesIndex()
  .then(() => {
    console.log("Done");
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });