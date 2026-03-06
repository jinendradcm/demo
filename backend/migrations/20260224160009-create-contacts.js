'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('contacts', {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      website: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      email_address: {
        type: Sequelize.STRING(255),
        allowNull: true,
        unique: true
      },
      domain: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      email_status: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      last_verified: {
        type: Sequelize.DATE,
        allowNull: true
      },
      full_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      first_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      middle_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      last_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      job_title: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      direct_dial: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      linkedin_url: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      city: {
        type: Sequelize.STRING(150),
        allowNull: true
      },
      country: {
        type: Sequelize.STRING(150),
        allowNull: true
      },
      state: {
        type: Sequelize.STRING(150),
        allowNull: true
      },
      zip_code: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      linkedin_connections: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      gender: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      experience: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      updated_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      years_in_current_role: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      previous_role_1: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_company_1: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_role_2: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_company_2: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_role_3: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_company_3: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_role_4: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_company_4: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_role_5: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      previous_company_5: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      company_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        references: {
          model: 'companies',
          key: 'id'
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
      },
      company_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      row_hash: {
        type: Sequelize.CHAR(40),
        allowNull: false,
        unique: true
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

    await queryInterface.addIndex('contacts', ['email_address'], { unique: true });
    await queryInterface.addIndex('contacts', ['domain']);
    await queryInterface.addIndex('contacts', ['country']);
    await queryInterface.addIndex('contacts', ['state']);
    await queryInterface.addIndex('contacts', ['city']);
    await queryInterface.addIndex('contacts', ['company_id']);
    await queryInterface.addIndex('contacts', ['last_verified', 'company_id']);
    await queryInterface.addIndex('contacts', ['job_title', 'full_name'], { type: 'FULLTEXT' });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('contacts');
  }
};
