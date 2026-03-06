require('dotenv').config();
const amqp = require('amqplib');
const { bulkIndexContacts, bulkIndexCompanies } = require('../services/esSync');

const ES_SYNC_QUEUE = "es_sync_queue";

async function startWorker() {
    try {
        const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
        const channel = await conn.createChannel();

        await channel.assertQueue(ES_SYNC_QUEUE, { durable: true });
        channel.prefetch(1);

        console.log(`🚀 ES-Sync Worker listening on queue: ${ES_SYNC_QUEUE}`);

        channel.consume(ES_SYNC_QUEUE, async (msg) => {
            if (!msg) return;

            try {
                const { type, data } = JSON.parse(msg.content.toString());
                console.log(`[ES-Worker] Processing ${type} sync task (${data.length} records)`);

                if (type === 'contacts') {
                    await bulkIndexContacts(data);
                } else if (type === 'companies') {
                    await bulkIndexCompanies(data);
                } else {
                    console.warn(`[ES-Worker] Unknown task type: ${type}`);
                }

                channel.ack(msg);
            } catch (err) {
                console.error("[ES-Worker] Error processing task:", err.message);
                // Exponential backoff or dead-lettering could be added here
                // For now, we'll nack and requeue once
                const deliveryCount = msg.fields.deliveryTag; // Simplistic retry logic
                if (deliveryCount < 5) {
                    channel.nack(msg, false, true); // requeue
                } else {
                    console.error(`[ES-Worker] Task failed after multiple retries. Discarding.`);
                    channel.nack(msg, false, false); // discard or move to DLQ
                }
            }
        }, { noAck: false });

        // Graceful shutdown
        process.once('SIGINT', async () => { await channel.close(); await conn.close(); process.exit(0); });
        process.once('SIGTERM', async () => { await channel.close(); await conn.close(); process.exit(0); });

    } catch (err) {
        console.error("[ES-Worker] Fatal error starting worker:", err.message);
        process.exit(1);
    }
}

startWorker();
