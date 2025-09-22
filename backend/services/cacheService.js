const redisClient = require('../config/redis');

module.exports = {
  async set(key, value, ttl = 3600) {
    const val = typeof value === 'object' ? JSON.stringify(value) : value;
    await redisClient.set(key, val, 'EX', ttl);
  },

  async get(key) {
    const val = await redisClient.get(key);
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  },

  async del(key) {
    return redisClient.del(key);
  },
};
