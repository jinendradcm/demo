const amqp = require('amqplib');
const logger = require('../utils/logger');

class AmqpConnection {
    constructor(url) {
        this.url = url || process.env.RABBITMQ_URL || 'amqp://localhost';
        this.connection = null;
        this.channel = null;
        this.reconnectTimeout = 5000;
        this.isClosing = false;
    }

    async connect() {
        if (this.isClosing) return null;
        if (this.connectingPromise) return this.connectingPromise;

        this.connectingPromise = (async () => {
            logger.info(`[AMQP] Attempting to connect to: ${this.url.replace(/:[^:@]+@/, ':****@')}`);
            try {
                this.connection = await amqp.connect(this.url);
                
                this.connection.on('error', (err) => {
                    if (err.message !== 'Connection closing') {
                        logger.error('[AMQP] Connection error:', err.message);
                    }
                });

                this.connection.on('close', () => {
                    logger.warn('[AMQP] Connection closed. Reconnecting...');
                    this.channel = null;
                    this.connection = null;
                    return setTimeout(() => this.connect(), this.reconnectTimeout);
                });

                this.channel = await this.connection.createChannel();
                logger.info('✅ [AMQP] Connected and channel created');
                
                this.connectingPromise = null;
                return this.channel;
            } catch (err) {
                logger.error(`❌ [AMQP] Connection failed: ${err.message}. Retrying in ${this.reconnectTimeout/1000}s...`);
                this.connectingPromise = null;
                setTimeout(() => this.connect(), this.reconnectTimeout);
                return null;
            }
        })();

        return this.connectingPromise;
    }

    async getChannel() {
        if (!this.channel) {
            await this.connect();
        }
        return this.channel;
    }

    async close() {
        this.isClosing = true;
        try {
            if (this.channel) await this.channel.close();
            if (this.connection) await this.connection.close();
        } catch (err) {
            logger.error('[AMQP] Error during close:', err.message);
        }
    }
}

module.exports = AmqpConnection;
