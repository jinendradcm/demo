module.exports = {
    apps: [
        {
            name: "dcm-server",
            script: "server.js",
            instances: 1,
            autorestart: true,
            watch: false,
            max_memory_restart: "1G",
            env: {
                NODE_ENV: "production",
            },
        },
        {
            name: "csv-worker",
            script: "workers/csvWorker.js",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production",
                RABBITMQ_URL: process.env.RABBITMQ_URL || "amqp://dcm_rabbitmq:5672",
            },
        },
        {
            name: "es-worker",
            script: "workers/esWorker.js",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production",
                RABBITMQ_URL: process.env.RABBITMQ_URL || "amqp://dcm_rabbitmq:5672",
            },
        },
        {
            name: "scraper-worker",
            script: "workers/linkedinScraperWorker.js",
            instances: 1,
            autorestart: true,
            watch: false,
            env: {
                NODE_ENV: "production",
                RABBITMQ_URL: process.env.RABBITMQ_URL || "amqp://dcm_rabbitmq:5672",
            },
        },
    ],
};
