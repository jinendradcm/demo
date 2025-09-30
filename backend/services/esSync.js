const { Client } = require("@elastic/elasticsearch");
const pLimit = require("p-limit"); // to control concurrency

const esClient = new Client({
  node: process.env.ELASTIC_URL || "http://localhost:9200",
  auth: process.env.ELASTIC_USER
    ? { username: process.env.ELASTIC_USER, password: process.env.ELASTIC_PASS }
    : undefined
});

const BULK_CHUNK_SIZE = 5000; // number of docs per ES bulk request
const CONCURRENCY_LIMIT = 5; // max concurrent bulk requests

// ------------------- CONTACT SYNC ------------------- //
async function indexContact(contact) {
  if (!contact || !contact.id) return;
  await esClient.index({ index: "contacts", id: contact.id.toString(), body: contact });
}

async function updateContactInES(contact) {
  if (!contact || !contact.id) return;
  await esClient.update({ index: "contacts", id: contact.id.toString(), doc: contact });
}

async function deleteContactFromES(contactId) {
  if (!contactId) return;
  await esClient.delete({ index: "contacts", id: contactId.toString() });
}

// BULK CONTACT SYNC (concurrent)
async function bulkIndexContacts(contacts) {
  if (!Array.isArray(contacts) || contacts.length === 0) return;

  const limit = pLimit(CONCURRENCY_LIMIT);

  const tasks = [];
  for (let i = 0; i < contacts.length; i += BULK_CHUNK_SIZE) {
    const chunk = contacts.slice(i, i + BULK_CHUNK_SIZE);
    tasks.push(limit(async () => {
      const body = chunk.flatMap(contact => [
        { index: { _index: "contacts", _id: contact.id.toString() } },
        contact
      ]);

      try {
        const { body: bulkResponse } = await esClient.bulk({ refresh: true, body });
        if (bulkResponse.errors) {
          const erroredDocs = [];
          bulkResponse.items.forEach((action, j) => {
            const op = Object.keys(action)[0];
            if (action[op].error) {
              erroredDocs.push({ status: action[op].status, error: action[op].error, document: chunk[j] });
            }
          });
          console.error("Bulk indexing errors (contacts):", erroredDocs);
        }
      } catch (err) {
        console.error("ES Bulk Error (contacts):", err);
      }
    }));
  }

  await Promise.all(tasks);
}

// ------------------- COMPANY SYNC ------------------- //
async function indexCompany(company) {
  if (!company || !company.id) return;
  await esClient.index({ index: "companies", id: company.id.toString(), body: company });
}

async function updateCompanyInES(company) {
  if (!company || !company.id) return;
  await esClient.update({ index: "companies", id: company.id.toString(), doc: company });
}

async function deleteCompanyFromES(companyId) {
  if (!companyId) return;
  await esClient.delete({ index: "companies", id: companyId.toString() });
}

// BULK COMPANY SYNC (concurrent)
async function bulkIndexCompanies(companies) {
  if (!Array.isArray(companies) || companies.length === 0) return;

  const limit = pLimit(CONCURRENCY_LIMIT);

  const tasks = [];
  for (let i = 0; i < companies.length; i += BULK_CHUNK_SIZE) {
    const chunk = companies.slice(i, i + BULK_CHUNK_SIZE);
    tasks.push(limit(async () => {
      const body = chunk.flatMap(company => [
        { index: { _index: "companies", _id: company.id.toString() } },
        company
      ]);

      try {
        const { body: bulkResponse } = await esClient.bulk({ refresh: true, body });
        if (bulkResponse.errors) {
          const erroredDocs = [];
          bulkResponse.items.forEach((action, j) => {
            const op = Object.keys(action)[0];
            if (action[op].error) {
              erroredDocs.push({ status: action[op].status, error: action[op].error, document: chunk[j] });
            }
          });
          console.error("Bulk indexing errors (companies):", erroredDocs);
        }
      } catch (err) {
        console.error("ES Bulk Error (companies):", err);
      }
    }));
  }

  await Promise.all(tasks);
}

module.exports = {
  indexContact,
  updateContactInES,
  deleteContactFromES,
  indexCompany,
  updateCompanyInES,
  deleteCompanyFromES,
  bulkIndexContacts,
  bulkIndexCompanies
};
