'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('companies', {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      website: {
        type: Sequelize.STRING,
        allowNull: false
      },
      company_name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      sub_industry: {
        type: Sequelize.STRING,
        allowNull: true
      },
      industry: {
        type: Sequelize.STRING,
        allowNull: true
      },
      founded_year: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      company_city: {
        type: Sequelize.STRING,
        allowNull: true
      },
      company_state: {
        type: Sequelize.STRING,
        allowNull: true
      },
      company_postal_code: {
        type: Sequelize.STRING,
        allowNull: true
      },
      company_country: {
        type: Sequelize.STRING,
        allowNull: true
      },
      company_linkedin_url: {
        type: Sequelize.STRING,
        allowNull: true
      },
      twitter_url: {
        type: Sequelize.STRING,
        allowNull: true
      },
      facebook_url: {
        type: Sequelize.STRING,
        allowNull: true
      },
      locations_details: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      sic_codes: {
        type: Sequelize.STRING,
        allowNull: true
      },
      naics: {
        type: Sequelize.STRING,
        allowNull: true
      },
      hq: {
        type: Sequelize.STRING,
        allowNull: true
      },
      associated_websites: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      associated_names: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      technology_spent: {
        type: Sequelize.STRING,
        allowNull: true
      },
      web_technology_spent: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      tech_stack: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      ownership_type: {
        type: Sequelize.STRING(250),
        allowNull: true
      },
      last_updated: {
        type: Sequelize.DATE,
        allowNull: true
      },
      product_based: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      industry_served: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      specialization: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      linkedin_employees: {
        type: Sequelize.STRING(250),
        allowNull: true
      },
      actual_employee_size: {
        type: Sequelize.STRING(250),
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

    await queryInterface.addIndex('companies', ['company_name'], { type: 'FULLTEXT' });
    await queryInterface.addIndex('companies', ['industry']);
    await queryInterface.addIndex('companies', ['sub_industry']);
    await queryInterface.addIndex('companies', ['company_country']);
    await queryInterface.addIndex('companies', ['company_state']);
    await queryInterface.addIndex('companies', ['company_city']);
    await queryInterface.addIndex('companies', ['founded_year']);
    await queryInterface.addIndex('companies', ['sic_codes']);
    await queryInterface.addIndex('companies', ['naics']);
    await queryInterface.addIndex('companies', ['last_updated']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('companies');
  }
};
