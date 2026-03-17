const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UserFactory = require('./User');
const ActivityLogFactory = require('./ActivityLog');
const UserLogFactory = require('./UserLog');
const ExportFactory = require('./Export');
const ExportItemFactory = require('./ExportItem');
const ExportLogFactory = require('./ExportLog');
const CompanyFactory = require('./Company');
const ContactFactory = require('./Contact');
const UploadLogFactory = require('./UploadLog');
const SearchLogFactory = require('./SearchLog');
const AutomationJobFactory = require('./AutomationJob');
const AutomationLogFactory = require('./AutomationLog');

// Initialize models
const User = UserFactory(sequelize, DataTypes);
const ActivityLog = ActivityLogFactory(sequelize, DataTypes);
const UserLog = UserLogFactory(sequelize, DataTypes);
const Export = ExportFactory(sequelize, DataTypes);
const ExportItem = ExportItemFactory(sequelize, DataTypes);
const ExportLog = ExportLogFactory(sequelize, DataTypes);
const Company = CompanyFactory(sequelize, DataTypes);
const Contact = ContactFactory(sequelize, DataTypes);
const UploadLog = UploadLogFactory(sequelize, DataTypes);
const SearchLog = SearchLogFactory(sequelize, DataTypes);
const AutomationJob = AutomationJobFactory(sequelize, DataTypes);
const AutomationLog = AutomationLogFactory(sequelize, DataTypes);

// Setup associations
User.hasMany(ActivityLog, { foreignKey: 'user_id', as: 'activityLogs' });
ActivityLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(UserLog, { foreignKey: 'user_id', as: 'userLogs' });
UserLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(Export, { foreignKey: 'user_id', as: 'exports' });
Export.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Export.hasMany(ExportItem, { foreignKey: 'export_id', as: 'items' });
ExportItem.belongsTo(Export, { foreignKey: 'export_id', as: 'export' });

Export.hasMany(ExportLog, { foreignKey: 'export_id', as: 'logs' });
ExportLog.belongsTo(Export, { foreignKey: 'export_id', as: 'export' });

Company.hasMany(Contact, { foreignKey: 'company_id', as: 'contacts' });
Contact.belongsTo(Company, { foreignKey: 'company_id', as: 'company' });

User.hasMany(UploadLog, { foreignKey: 'user_id', as: 'uploadLogs' });
UploadLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(SearchLog, { foreignKey: 'user_id', as: 'searchLogs' });
SearchLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

AutomationJob.hasMany(AutomationLog, { foreignKey: 'job_id', as: 'logs' });
AutomationLog.belongsTo(AutomationJob, { foreignKey: 'job_id', as: 'job' });

module.exports = {
  sequelize,
  Sequelize,
  User,
  ActivityLog,
  UserLog,
  Export,
  ExportItem,
  ExportLog,
  Company,
  Contact,
  UploadLog,
  SearchLog,
  AutomationJob,
  AutomationLog,
};
