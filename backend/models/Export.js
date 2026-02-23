// models/Export.js
module.exports = (sequelize, DataTypes) => {
    const Export = sequelize.define(
        'Export',
        {
            id: {
                type: DataTypes.BIGINT.UNSIGNED,
                primaryKey: true,
                autoIncrement: true,
            },
            user_id: {
                type: DataTypes.BIGINT.UNSIGNED,
                allowNull: false,
                references: { model: 'users', key: 'id' },
                onDelete: 'CASCADE',
            },
            export_name: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            record_type: {
                type: DataTypes.STRING(50),
                allowNull: false,
            },
            file_path: {
                type: DataTypes.TEXT,
                allowNull: true,
            },
            status: {
                type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed'),
                defaultValue: 'pending',
            },
            total_records: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
            },
            processed_records: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
        },
        {
            tableName: 'exports',
            underscored: true,
            timestamps: false,
        }
    );

    return Export;
};
