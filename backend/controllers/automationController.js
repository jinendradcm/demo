const { AutomationJob, AutomationLog } = require("../models");
const { formatResponse } = require("../utils/responseFormatter");
const si = require("systeminformation");
const amqp = require("amqplib");
const AmqpConnection = require("../config/amqp");

// Singleton job identifier for this specific automation
const JOB_NAME = "LinkedIn Company Scraper";
const SCRAPER_QUEUE = "linkedin_scraper_queue";

async function getJobStatus(req, res, next) {
  try {
    let job = await AutomationJob.findOne({ where: { name: JOB_NAME } });
    if (!job) {
      job = await AutomationJob.create({
        name: JOB_NAME,
        status: "idle",
        concurrency: 12,
      });
    }
    res.json(formatResponse(true, "Job status fetched", job));
  } catch (err) {
    next(err);
  }
}

async function startJob(req, res, next) {
  try {
    let job = await AutomationJob.findOne({ where: { name: JOB_NAME } });

    if (!job) {
      job = await AutomationJob.create({
        name: JOB_NAME,
        status: "idle",
        concurrency: 12,
      });
    }

    if (job.status === "running") {
      return res
        .status(400)
        .json(formatResponse(false, "Job is already running"));
    }

    // ✅ Connect FIRST
    const amqpConn = new AmqpConnection();
    const channel = await amqpConn.connect();

    if (!channel) {
      return res
        .status(500)
        .json(formatResponse(false, "Failed to connect to message queue"));
    }

    await channel.assertQueue(SCRAPER_QUEUE, { durable: true });

    // ✅ Send ONLY ONCE
    await channel.sendToQueue(
      SCRAPER_QUEUE,
      Buffer.from(JSON.stringify({ jobId: job.id })),
      { persistent: true },
    );

    // ✅ Update job status
    await job.update({
      status: "running",
      last_run_at: new Date(),
    });

    await AutomationLog.create({
      job_id: job.id,
      level: "info",
      message: "Job started/resumed by Super Admin",
    });

    res.json(formatResponse(true, "Job queued successfully"));
  } catch (err) {
    console.error("Start Job Error:", err);
    next(err);
  }
}
async function stopJob(req, res, next) {
  try {
    const job = await AutomationJob.findOne({ where: { name: JOB_NAME } });
    if (!job)
      return res.status(404).json(formatResponse(false, "Job not found"));

    await job.update({ status: "stopped" });

    await AutomationLog.create({
      job_id: job.id,
      level: "info",
      message: "Job stopped by Super Admin",
    });

    res.json(formatResponse(true, "Job stopped successfully"));
  } catch (err) {
    next(err);
  }
}

async function pauseJob(req, res, next) {
  try {
    const job = await AutomationJob.findOne({ where: { name: JOB_NAME } });
    if (!job)
      return res.status(404).json(formatResponse(false, "Job not found"));

    await job.update({ status: "paused" });

    await AutomationLog.create({
      job_id: job.id,
      level: "info",
      message: "Job paused by Super Admin",
    });

    res.json(formatResponse(true, "Job paused successfully"));
  } catch (err) {
    next(err);
  }
}

async function updateConcurrency(req, res, next) {
  try {
    const { concurrency } = req.body;
    if (concurrency === undefined || concurrency < 1) {
      return res
        .status(400)
        .json(formatResponse(false, "Invalid concurrency value"));
    }

    const job = await AutomationJob.findOne({ where: { name: JOB_NAME } });
    if (!job)
      return res.status(404).json(formatResponse(false, "Job not found"));

    await job.update({ concurrency });

    res.json(formatResponse(true, "Concurrency updated successfully"));
  } catch (err) {
    next(err);
  }
}

async function getJobLogs(req, res, next) {
  try {
    const job = await AutomationJob.findOne({ where: { name: JOB_NAME } });
    if (!job)
      return res.status(404).json(formatResponse(false, "Job not found"));

    const logs = await AutomationLog.findAll({
      where: { job_id: job.id },
      order: [["created_at", "DESC"]],
      limit: 100,
    });

    res.json(formatResponse(true, "Job logs fetched", logs));
  } catch (err) {
    next(err);
  }
}

async function getResourceUsage(req, res, next) {
  try {
    const cpu = await si.currentLoad();
    const mem = await si.mem();

    const cpuUsage = Math.round(cpu.currentLoad);
    const memUsage = Math.round((mem.active / mem.total) * 100);

    // Concurrency suggestion logic
    // Rule of thumb: each browser takes ~200MB-400MB RAM and some CPU
    // We can suggest concurrency based on free RAM
    const freeMemGB = mem.available / (1024 * 1024 * 1024);
    let suggestion = 12; // Default
    if (freeMemGB < 2) suggestion = 2;
    else if (freeMemGB < 4) suggestion = 4;
    else if (freeMemGB < 8) suggestion = 8;
    else if (freeMemGB < 16) suggestion = 12;
    else suggestion = 20;

    res.json(
      formatResponse(true, "Resource usage fetched", {
        cpu: cpuUsage,
        memory: memUsage,
        suggestion,
      }),
    );
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getJobStatus,
  startJob,
  stopJob,
  pauseJob,
  updateConcurrency,
  getJobLogs,
  getResourceUsage,
};
