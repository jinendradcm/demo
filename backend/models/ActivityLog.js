// // models/ActivityLog.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const ActivityLog = sequelize.define(
//   'ActivityLog',
//   {
//     id: {
//       type: DataTypes.BIGINT.UNSIGNED, // match User.id
//       primaryKey: true,
//       autoIncrement: true,
//     },

//     userId: {
//       type: DataTypes.BIGINT.UNSIGNED, // match User.id
//       allowNull: false,
//       references: {
//         model: 'users', // table name must be lowercase if using underscored
//         key: 'id',
//       },
//       onDelete: 'CASCADE',
//     },

//     action: {
//       type: DataTypes.STRING(255),
//       allowNull: false,
//     },

//     ipAddress: {
//       type: DataTypes.STRING(45), // supports IPv6
//       allowNull: true,
//     },

//     userAgent: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },

//     createdAt: {
//       type: DataTypes.DATE,
//       defaultValue: DataTypes.NOW,
//     },
//   },
//   {
//     tableName: 'activity_logs',
//     underscored: true, // keep snake_case consistent
//     timestamps: false, // manually using createdAt
//   }
// );

// // Helper method for logging
// ActivityLog.logActivity = async function (userId, action, req = null) {
//   try {
//     await ActivityLog.create({
//       userId,
//       action,
//       ipAddress: req?.ip || null,
//       userAgent: req?.headers['user-agent'] || null,
//     });
//   } catch (err) {
//     console.error('Failed to log activity:', err.message);
//   }
// };

// module.exports = ActivityLog;

// models/ActivityLog.js
module.exports = (sequelize, DataTypes) => {
  const ActivityLog = sequelize.define(
    'ActivityLog',
    {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
      },
      userId: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      action: { type: DataTypes.STRING(255), allowNull: false },
      ipAddress: { type: DataTypes.STRING(45), allowNull: true },
      userAgent: { type: DataTypes.TEXT, allowNull: true },
      metadata: { type: DataTypes.JSON, allowNull: true },
    },
    {
      tableName: 'activity_logs',
      underscored: true,
      timestamps: true,
      updatedAt: false,
    }
  );

  // 🔹 Helper method for logging
  ActivityLog.logActivity = async function (userId, action, req = null, metadata = null) {
    try {
      await ActivityLog.create({
        userId,
        action,
        ipAddress: req?.ip || null,
        userAgent: req?.headers?.['user-agent'] || null,
        metadata,
      });
    } catch (err) {
      console.error('Failed to log activity:', err.message);
    }
  };

  return ActivityLog;
};
