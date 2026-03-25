require("dotenv").config();
const amqp = require("amqplib");
const { bulkIndexContacts, bulkIndexCompanies } = require("../services/esSync");

const ES_SYNC_QUEUE = "es_sync_queue";

const AmqpConnection = require("../config/amqp");
const amqpConn = new AmqpConnection();

async function startWorker() {
  const channel = await amqpConn.connect();
  if (!channel) {
    console.warn("[ES-Worker] AMQP channel not ready. Retrying in 5 seconds...");
    return setTimeout(() => startWorker(), 5000);
  }

  try {
    await channel.assertQueue(ES_SYNC_QUEUE, { durable: true });
    channel.prefetch(1);

    console.log(`🚀 ES-Sync Worker listening on queue: ${ES_SYNC_QUEUE}`);

    channel.consume(
      ES_SYNC_QUEUE,
      async (msg) => {
        if (!msg) return;

        try {
          const { type, data } = JSON.parse(msg.content.toString());
          console.log(
            `[ES-Worker] Processing ${type} sync task (${data.length} records)`,
          );

          if (type === "contacts") {
            await bulkIndexContacts(data);
          } else if (type === "companies") {
            await bulkIndexCompanies(data);
          } else {
            console.warn(`[ES-Worker] Unknown task type: ${type}`);
          }

          channel.ack(msg);
        } catch (err) {
          console.error("[ES-Worker] Error processing task:", err.message);
          // Simple retry logic
          const deliveryCount = msg.fields.deliveryTag || 0;
          if (deliveryCount < 5) {
            channel.nack(msg, false, true); // requeue
          } else {
            console.error(
              `[ES-Worker] Task failed after multiple retries. Discarding.`,
            );
            channel.nack(msg, false, false); // discard
          }
        }
      },
      { noAck: false },
    );

    // Graceful shutdown
    process.once("SIGINT", async () => {
      await amqpConn.close();
      process.exit(0);
    });
    process.once("SIGTERM", async () => {
      await amqpConn.close();
      process.exit(0);
    });
  } catch (err) {
    console.error("[ES-Worker] Error setting up queue:", err.message);
    setTimeout(() => startWorker(), 5000);
  }
}

startWorker();
