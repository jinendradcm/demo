// models/ExportLog.js
module.exports = (sequelize, DataTypes) => {
    const ExportLog = sequelize.define(
        'ExportLog',
        {
            id: {
                type: DataTypes.BIGINT.UNSIGNED,
                primaryKey: true,
                autoIncrement: true,
            },
            export_id: {
                type: DataTypes.BIGINT.UNSIGNED,
                allowNull: false,
                references: { model: 'exports', key: 'id' },
                onDelete: 'CASCADE',
            },
            event_type: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            message: {
                type: DataTypes.TEXT,
                allowNull: true,
            },
            file_path: {
                type: DataTypes.STRING(500),
                allowNull: true,
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
            },
        },
        {
            tableName: 'export_logs',
            underscored: true,
            timestamps: false,
        }
    );

    return ExportLog;
};
