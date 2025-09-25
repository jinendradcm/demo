// models/index.js
const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Import model factories
const UserFactory = require('./user');
const ActivityLogFactory = require('./ActivityLog');

// Initialize models
const User = UserFactory(sequelize, DataTypes);
const ActivityLog = ActivityLogFactory(sequelize, DataTypes);

// Setup associations
User.hasMany(ActivityLog, { foreignKey: 'userId', as: 'logs' });
ActivityLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Export all models + sequelize connection
module.exports = {
  sequelize,
  Sequelize,
  User,
  ActivityLog,
};
