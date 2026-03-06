// models/UploadLog.js
module.exports = (sequelize, DataTypes) => {
    const UploadLog = sequelize.define(
        'UploadLog',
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
            file_name: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            file_path: {
                type: DataTypes.STRING(500),
                allowNull: true,
            },
            file_size_mb: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: true,
            },
            file_type: {
                type: DataTypes.STRING(50),
                allowNull: true,
            },
            upload_type: {
                type: DataTypes.ENUM('companies', 'contacts'),
                allowNull: false,
            },
            action_type: {
                type: DataTypes.ENUM('insert', 'update', 'download'),
                defaultValue: 'insert',
            },
            total_records: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
            },
            valid_records: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
            },
            duplicate_records: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
            },
            status: {
                type: DataTypes.ENUM('processing', 'completed', 'failed'),
                defaultValue: 'processing',
            },
            error_message: {
                type: DataTypes.TEXT,
                allowNull: true,
            },
            started_at: {
                type: DataTypes.DATE,
                defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
            },
            completed_at: {
                type: DataTypes.DATE,
                allowNull: true,
            },
        },
        {
            tableName: 'upload_logs',
            underscored: true,
            timestamps: true, // Table has createdAt/updatedAt
        }
    );

    return UploadLog;
};
