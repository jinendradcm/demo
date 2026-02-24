// models/SearchLog.js
module.exports = (sequelize, DataTypes) => {
    const SearchLog = sequelize.define(
        'SearchLog',
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
            },
            user_id: {
                type: DataTypes.BIGINT,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: true,
            },
            user_type: {
                type: DataTypes.ENUM('user', 'admin', 'superadmin'),
                defaultValue: 'user',
            },
            action: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: true,
            },
            has_file: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
            },
            file_path: {
                type: DataTypes.TEXT,
                allowNull: true,
            },
            created_at: {
                type: DataTypes.DATE,
                defaultValue: DataTypes.NOW,
            },
        },
        {
            tableName: 'search_logs',
            underscored: true,
            timestamps: false,
        }
    );

    return SearchLog;
};
