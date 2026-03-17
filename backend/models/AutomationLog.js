module.exports = (sequelize, DataTypes) => {
  const AutomationLog = sequelize.define('AutomationLog', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    job_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false
    },
    level: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: 'info'
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    details: {
      type: DataTypes.JSON,
      allowNull: true
    }
  }, {
    tableName: 'automation_logs',
    timestamps: true,
    updatedAt: false, // Only created_at is needed
    underscored: true
  });

  AutomationLog.associate = (models) => {
    AutomationLog.belongsTo(models.AutomationJob, {
      foreignKey: 'job_id',
      as: 'job'
    });
  };

  return AutomationLog;
};
