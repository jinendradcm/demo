// const { Sequelize, DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const UserFactory = require('./User');
// const ActivityLogFactory = require('./ActivityLog');

// // Initialize models
// const User = UserFactory(sequelize, DataTypes);
// const ActivityLog = ActivityLogFactory(sequelize, DataTypes);

// // Setup associations
// User.hasMany(ActivityLog, { foreignKey: 'userId', as: 'logs' });
// ActivityLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// module.exports = { sequelize, Sequelize, User, ActivityLog };

const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UserFactory = require('./User');
const ActivityLogFactory = require('./ActivityLog');

// Initialize models
const User = UserFactory(sequelize, DataTypes);
const ActivityLog = ActivityLogFactory(sequelize, DataTypes);

// Setup associations
User.hasMany(ActivityLog, { foreignKey: 'userId', as: 'logs' });
ActivityLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  Sequelize,
  User,
  ActivityLog,
};
