// const { Client } = require("@elastic/elasticsearch");
// const pLimit = require("p-limit"); // to control concurrency

// const esClient = new Client({
//   node: process.env.ELASTIC_URL || "http://localhost:9200",
//   auth: process.env.ELASTIC_USER
//     ? { username: process.env.ELASTIC_USER, password: process.env.ELASTIC_PASS }
//     : undefined
// });

// const BULK_CHUNK_SIZE = 5000; // number of docs per ES bulk request
// const CONCURRENCY_LIMIT = 5; // max concurrent bulk requests

// // ------------------- CONTACT SYNC ------------------- //
// async function indexContact(contact) {
//   if (!contact || !contact.id) return;
//   await esClient.index({ index: "contacts", id: contact.id.toString(), body: contact });
// }

// async function updateContactInES(contact) {
//   if (!contact || !contact.id) return;
//   await esClient.update({ index: "contacts", id: contact.id.toString(), doc: contact });
// }

// async function deleteContactFromES(contactId) {
//   if (!contactId) return;
//   await esClient.delete({ index: "contacts", id: contactId.toString() });
// }

// // BULK CONTACT SYNC (concurrent)
// async function bulkIndexContacts(contacts) {
//   if (!Array.isArray(contacts) || contacts.length === 0) return;

//   const limit = pLimit(CONCURRENCY_LIMIT);

//   const tasks = [];
//   for (let i = 0; i < contacts.length; i += BULK_CHUNK_SIZE) {
//     const chunk = contacts.slice(i, i + BULK_CHUNK_SIZE);
//     tasks.push(limit(async () => {
//       const body = chunk.flatMap(contact => [
//         { index: { _index: "contacts", _id: contact.id.toString() } },
//         contact
//       ]);

//       try {
//         const { body: bulkResponse } = await esClient.bulk({ refresh: true, body });
//         if (bulkResponse.errors) {
//           const erroredDocs = [];
//           bulkResponse.items.forEach((action, j) => {
//             const op = Object.keys(action)[0];
//             if (action[op].error) {
//               erroredDocs.push({ status: action[op].status, error: action[op].error, document: chunk[j] });
//             }
//           });
//           console.error("Bulk indexing errors (contacts):", erroredDocs);
//         }
//       } catch (err) {
//         console.error("ES Bulk Error (contacts):", err);
//       }
//     }));
//   }

//   await Promise.all(tasks);
// }

// // ------------------- COMPANY SYNC ------------------- //
// async function indexCompany(company) {
//   if (!company || !company.id) return;
//   await esClient.index({ index: "companies", id: company.id.toString(), body: company });
// }

// async function updateCompanyInES(company) {
//   if (!company || !company.id) return;
//   await esClient.update({ index: "companies", id: company.id.toString(), doc: company });
// }

// async function deleteCompanyFromES(companyId) {
//   if (!companyId) return;
//   await esClient.delete({ index: "companies", id: companyId.toString() });
// }

// // BULK COMPANY SYNC (concurrent)
// async function bulkIndexCompanies(companies) {
//   if (!Array.isArray(companies) || companies.length === 0) return;

//   const limit = pLimit(CONCURRENCY_LIMIT);

//   const tasks = [];
//   for (let i = 0; i < companies.length; i += BULK_CHUNK_SIZE) {
//     const chunk = companies.slice(i, i + BULK_CHUNK_SIZE);
//     tasks.push(limit(async () => {
//       const body = chunk.flatMap(company => [
//         { index: { _index: "companies", _id: company.id.toString() } },
//         company
//       ]);

//       try {
//         const { body: bulkResponse } = await esClient.bulk({ refresh: true, body });
//         if (bulkResponse.errors) {
//           const erroredDocs = [];
//           bulkResponse.items.forEach((action, j) => {
//             const op = Object.keys(action)[0];
//             if (action[op].error) {
//               erroredDocs.push({ status: action[op].status, error: action[op].error, document: chunk[j] });
//             }
//           });
//           console.error("Bulk indexing errors (companies):", erroredDocs);
//         }
//       } catch (err) {
//         console.error("ES Bulk Error (companies):", err);
//       }
//     }));
//   }

//   await Promise.all(tasks);
// }

// module.exports = {
//   indexContact,
//   updateContactInES,
//   deleteContactFromES,
//   indexCompany,
//   updateCompanyInES,
//   deleteCompanyFromES,
//   bulkIndexContacts,
//   bulkIndexCompanies
// };


const { Client } = require("@elastic/elasticsearch");
const pLimit = require("p-limit");
const fs = require("fs");
const path = require("path");
const amqp = require("amqplib");

const ES_SYNC_QUEUE = "es_sync_queue";

const esClient = new Client({
  node: process.env.ELASTIC_URL || "http://localhost:9201",
  auth: {
    username: process.env.ELASTIC_USER || "elastic",
    password: process.env.ELASTIC_PASS || "changeme"
  },
  tls: {
    // Disable certificate verification for local dev only
    rejectUnauthorized: false

    // Optional: if you want to use your Elasticsearch-generated CA
    // ca: fs.readFileSync(path.join(__dirname, "../certs/http_ca.crt"))
  }
});

const BULK_CHUNK_SIZE = 5000;      // docs per ES bulk batch
const CONCURRENCY_LIMIT = 5;       // max concurrent bulk requests
const MAX_RETRIES = 2;             // retry count for failed docs

// ------------------ Utility Functions ------------------ //
async function ensureIndexExists(indexName) {
  const exists = await esClient.indices.exists({ index: indexName });
  if (!exists) {
    await esClient.indices.create({ index: indexName });
    console.log(`[ES] Created missing index: ${indexName}`);
  }
}

const logError = (context, err) => {
  console.error(`[${new Date().toISOString()}] [${context}]`, err);
};

// Retry bulk helper
async function retryFailedDocs(indexName, failedDocs, attempt = 1) {
  if (attempt > MAX_RETRIES || failedDocs.length === 0) return;

  console.warn(`[ES] Retrying ${failedDocs.length} failed ${indexName} docs (Attempt ${attempt})`);
  try {
    const retryBody = failedDocs.flatMap(doc => [
      { index: { _index: indexName, _id: doc.document.id.toString() } },
      doc.document
    ]);

    const retryResponse = await esClient.bulk({ refresh: true, body: retryBody });

    if (retryResponse.errors) {
      const stillFailed = [];
      retryResponse.items.forEach((action, i) => {
        const op = Object.keys(action)[0];
        if (action[op].error) {
          stillFailed.push({
            status: action[op].status,
            error: action[op].error,
            document: failedDocs[i].document,
          });
        }
      });

      if (stillFailed.length > 0) {
        console.error(
          `[ES] Still failing after retry attempt ${attempt} (${indexName}):`,
          JSON.stringify(stillFailed, null, 2)
        );
        await retryFailedDocs(indexName, stillFailed, attempt + 1);
      }
    }
  } catch (err) {
    logError(`ES Retry Bulk Error (${indexName})`, err);
  }
}

// ------------------ CONTACT SYNC ------------------ //
async function indexContact(contact) {
  if (!contact || !contact.id) return;
  await ensureIndexExists("contacts");
  await esClient.index({ index: "contacts", id: contact.id.toString(), body: contact });
}

async function updateContactInES(contact) {
  if (!contact || !contact.id) return;
  await ensureIndexExists("contacts");
  await esClient.update({
    index: "contacts",
    id: contact.id.toString(),
    doc: contact,
    doc_as_upsert: true
  });
}

async function deleteContactFromES(contactId) {
  if (!contactId) return;
  await esClient.delete({ index: "contacts", id: contactId.toString() });
}

// BULK CONTACT SYNC (with concurrency & retries)
async function bulkIndexContacts(contacts) {
  if (!Array.isArray(contacts) || contacts.length === 0) return;

  await ensureIndexExists("contacts");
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
        const bulkResponse = await esClient.bulk({ refresh: false, body });

        if (bulkResponse.errors) {
          const failed = [];
          bulkResponse.items.forEach((action, j) => {
            const op = Object.keys(action)[0];
            if (action[op].error) {
              failed.push({
                status: action[op].status,
                error: action[op].error,
                document: chunk[j]
              });
            }
          });
          console.error(`[ES] Bulk indexing errors (contacts): ${failed.length}`);
          await retryFailedDocs("contacts", failed);
        }
      } catch (err) {
        logError("ES Bulk Error (contacts)", err);
      }
    }));
  }

  await Promise.all(tasks);
}

// ------------------ COMPANY SYNC ------------------ //
async function indexCompany(company) {
  if (!company || !company.id) return;
  await ensureIndexExists("companies");
  await esClient.index({ index: "companies", id: company.id.toString(), body: company });
}

async function updateCompanyInES(company) {
  if (!company || !company.id) return;
  await ensureIndexExists("companies");
  await esClient.update({
    index: "companies",
    id: company.id.toString(),
    doc: company,
    doc_as_upsert: true
  });
}

async function deleteCompanyFromES(companyId) {
  if (!companyId) return;
  await esClient.delete({ index: "companies", id: companyId.toString() });
}

// BULK COMPANY SYNC (with concurrency & retries)
async function bulkIndexCompanies(companies) {
  if (!Array.isArray(companies) || companies.length === 0) return;

  await ensureIndexExists("companies");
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
        const bulkResponse = await esClient.bulk({ refresh: false, body });

        if (bulkResponse.errors) {
          const failed = [];
          bulkResponse.items.forEach((action, j) => {
            const op = Object.keys(action)[0];
            if (action[op].error) {
              failed.push({
                status: action[op].status,
                error: action[op].error,
                document: chunk[j]
              });
            }
          });
          if (failed.length) {
            console.error("[ES] Bulk indexing errors (companies):", JSON.stringify(failed, null, 2));
          }
          await retryFailedDocs("companies", failed);

        }
      } catch (err) {
        logError("ES Bulk Error (companies)", err);
      }
    }));
  }

  await Promise.all(tasks);
}

// ------------------ ASYNC QUEUEING ------------------ //
async function queueSyncTask(type, data) {
  try {
    const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
    const channel = await conn.createChannel();
    await channel.assertQueue(ES_SYNC_QUEUE, { durable: true });

    const message = JSON.stringify({ type, data });
    channel.sendToQueue(ES_SYNC_QUEUE, Buffer.from(message), { persistent: true });

    console.log(`[ES-Sync] Queued ${type} sync task (${data.length} records)`);

    setTimeout(() => {
      channel.close();
      conn.close();
    }, 500);
  } catch (err) {
    console.error("[ES-Sync] Failed to queue sync task:", err.message);
  }
}

// ------------------ EXPORTS ------------------ //
module.exports = {
  indexContact,
  updateContactInES,
  deleteContactFromES,
  indexCompany,
  updateCompanyInES,
  deleteCompanyFromES,
  bulkIndexContacts,
  bulkIndexCompanies,
  queueSyncTask
};
