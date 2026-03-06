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
      user_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
      },
      relatedId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'related_id'
      },
      relatedType: {
        type: DataTypes.ENUM('export', 'upload'),
        allowNull: true,
        field: 'related_type'
      },
      eventType: {
        type: DataTypes.ENUM('created', 'started', 'completed', 'downloaded', 'uploaded', 'validated', 'inserted', 'failed'),
        allowNull: false,
        field: 'event_type'
      },
      fileName: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: 'file_name'
      },
      filePath: {
        type: DataTypes.STRING(500),
        allowNull: true,
        field: 'file_path'
      },
      fileType: {
        type: DataTypes.STRING(50),
        allowNull: true,
        field: 'file_type'
      },
      fileSizeMb: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        field: 'file_size_mb'
      },
      uploadType: {
        type: DataTypes.ENUM('companies', 'contacts'),
        allowNull: true,
        field: 'upload_type'
      },
      actionType: {
        type: DataTypes.ENUM('insert', 'update', 'download'),
        allowNull: true,
        field: 'action_type'
      },
      status: {
        type: DataTypes.ENUM('processing', 'completed', 'failed'),
        defaultValue: 'processing',
      },
      total_records: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      valid_records: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      duplicate_records: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      errorMessage: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'error_message'
      },
      started_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
      },
      completed_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
      },
    },
    {
      tableName: 'activity_logs',
      underscored: true,
      timestamps: false, // handled manually in SQL but Sequelize can still map
    }
  );

  // 🔹 Helper method for logging
  ActivityLog.logActivity = async function (userId, eventType, req = null, metadata = null) {
    try {
      await ActivityLog.create({
        user_id: userId,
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
