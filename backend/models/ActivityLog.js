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
      relatedId: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
      },
      relatedType: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      eventType: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      fileName: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      filePath: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      fileType: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      uploadType: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      actionType: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      totalRecords: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      validRecords: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      duplicateRecords: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      errorMessage: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      startedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      completedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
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
  ActivityLog.logActivity = async function (userId, eventType, req = null, metadata = null) {
    try {
      await ActivityLog.create({
        userId,
        eventType,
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
