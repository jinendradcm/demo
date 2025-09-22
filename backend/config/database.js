require('dotenv').config();
const { Sequelize } = require('sequelize');
const logger = require('./logger');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    dialect: 'mysql',
    pool: { max: 20, min: 0, acquire: 30000, idle: 10000 },
    logging: (msg) =>
      process.env.NODE_ENV === 'development' ? console.log(msg) : logger.debug(msg),
    define: { underscored: true, timestamps: true },
  }
);

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL connected');
  } catch (error) {
    console.error('❌ MySQL connection failed:', error);
    throw error;
  }
}

module.exports = sequelize;
module.exports.testConnection = testConnection;
