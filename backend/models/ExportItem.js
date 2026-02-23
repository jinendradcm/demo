// models/ExportItem.js
module.exports = (sequelize, DataTypes) => {
    const ExportItem = sequelize.define(
        'ExportItem',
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
            record_id: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            record_type: {
                type: DataTypes.STRING(50),
                allowNull: false,
            },
        },
        {
            tableName: 'export_items',
            underscored: true,
            timestamps: false,
        }
    );

    return ExportItem;
};
