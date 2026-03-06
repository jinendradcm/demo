'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('export_items', {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      export_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'exports',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      record_id: {
        type: Sequelize.BIGINT,
        allowNull: false
      },
      record_type: {
        type: Sequelize.ENUM('contacts', 'companies'),
        allowNull: false
      },
      added_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    await queryInterface.addIndex('export_items', ['export_id']);
    await queryInterface.addIndex('export_items', ['record_id', 'record_type']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('export_items');
  }
};
