module.exports = (sequelize, DataTypes) => {
  const AutomationJob = sequelize.define('AutomationJob', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('idle', 'running', 'paused', 'stopped', 'failed'),
      defaultValue: 'idle',
      allowNull: false
    },
    total_records: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    processed_records: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    error_records: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    concurrency: {
      type: DataTypes.INTEGER,
      defaultValue: 12
    },
    last_run_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'automation_jobs',
    timestamps: true,
    underscored: true
  });

  AutomationJob.associate = (models) => {
    AutomationJob.hasMany(models.AutomationLog, {
      foreignKey: 'job_id',
      as: 'logs',
      onDelete: 'CASCADE'
    });
  };

  return AutomationJob;
};
