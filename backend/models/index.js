// const Sequelize = require('sequelize');
// const sequelizeInstance = require('../config/database');

// const db = {};

// // load models
// db.User = require('./User')(sequelizeInstance, Sequelize.DataTypes);

// Object.keys(db).forEach((modelName) => {
//   if (db[modelName].associate) db[modelName].associate(db);
// });

// db.sequelize = sequelizeInstance;
// db.Sequelize = Sequelize;

// module.exports = db;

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

module.exports = { sequelize, Sequelize, User, ActivityLog };
