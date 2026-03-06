'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('activity_logs', {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      user_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      related_id: {
        type: Sequelize.BIGINT,
        allowNull: true
      },
      related_type: {
        type: Sequelize.ENUM('export', 'upload'),
        allowNull: true
      },
      event_type: {
        type: Sequelize.ENUM('created', 'started', 'completed', 'downloaded', 'uploaded', 'validated', 'inserted', 'failed'),
        allowNull: false
      },
      file_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      file_path: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      file_type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      file_size_mb: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      upload_type: {
        type: Sequelize.ENUM('companies', 'contacts'),
        allowNull: true
      },
      action_type: {
        type: Sequelize.ENUM('insert', 'update', 'download'),
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('processing', 'completed', 'failed'),
        defaultValue: 'processing',
        allowNull: false
      },
      total_records: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      valid_records: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      duplicate_records: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      message: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      error_message: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      started_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      completed_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    await queryInterface.addIndex('activity_logs', ['user_id']);
    await queryInterface.addIndex('activity_logs', ['related_id', 'related_type']);
    await queryInterface.addIndex('activity_logs', ['status']);
    await queryInterface.addIndex('activity_logs', ['event_type']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('activity_logs');
  }
};
