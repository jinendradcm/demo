const Sequelize = require('sequelize');
const sequelizeInstance = require('../config/database');

const db = {};

// load models
db.User = require('./User')(sequelizeInstance, Sequelize.DataTypes);

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) db[modelName].associate(db);
});

db.sequelize = sequelizeInstance;
db.Sequelize = Sequelize;

module.exports = db;
