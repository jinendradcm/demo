// models/UserLog.js
module.exports = (sequelize, DataTypes) => {
    const UserLog = sequelize.define(
        'UserLog',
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
            action: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            metadata: {
                type: DataTypes.JSON,
                allowNull: true,
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
            },
        },
        {
            tableName: 'user_logs',
            underscored: true,
            timestamps: false, // Using explicit created_at
        }
    );

    return UserLog;
};
