// utils/rabbitmq.js
const amqp = require("amqplib");
let channel;
async function getChannel() {
  if (channel) return channel;
  const conn = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
  channel = await conn.createChannel();
  await channel.assertQueue("csv_upload_queue", { durable: true });
  return channel;
}

async function enqueueCSVBatch(tableName, batch, userId) {
  const ch = await getChannel();
  const msg = JSON.stringify({ tableName, batch, userId });
  ch.sendToQueue("csv_upload_queue", Buffer.from(msg), { persistent: true });
  console.log(`📤 Enqueued batch (${batch.length}) for ${tableName}`);
}

module.exports = { enqueueCSVBatch };
