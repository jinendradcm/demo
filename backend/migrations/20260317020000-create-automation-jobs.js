'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('automation_jobs', {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('idle', 'running', 'paused', 'stopped', 'failed'),
        defaultValue: 'idle',
        allowNull: false
      },
      total_records: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      processed_records: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      error_records: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      concurrency: {
        type: Sequelize.INTEGER,
        defaultValue: 12
      },
      last_run_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    // Seed the initial job record
    await queryInterface.bulkInsert('automation_jobs', [{
      name: 'LinkedIn Company Scraper',
      status: 'idle',
      concurrency: 12,
      created_at: new Date(),
      updated_at: new Date()
    }]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('automation_jobs');
  }
};
