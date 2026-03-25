const amqplib = require('amqplib');
const { AutomationJob } = require('./models');

async function triggerScrape() {
  const conn = await amqplib.connect('amqp://guest:guest@rabbitmq:5672');
  const channel = await conn.createChannel();
  const queue = 'linkedin_scraper_queue';

  // Create a temporary automation job
  const job = await AutomationJob.create({
    name: 'Verification Job',
    status: 'idle',
    concurrency: 1
  });

  const payload = {
    jobId: job.id
  };

  await channel.assertQueue(queue, { durable: true });
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(payload)), { persistent: true });

  console.log(`Triggered job ${job.id}`);
  
  await channel.close();
  await conn.close();
  process.exit();
}

triggerScrape();
