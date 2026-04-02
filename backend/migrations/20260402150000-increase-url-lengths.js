'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Companies table updates
    await queryInterface.changeColumn('companies', 'company_linkedin_url', {
      type: Sequelize.TEXT,
      allowNull: true
    });
    await queryInterface.changeColumn('companies', 'website', {
      type: Sequelize.TEXT,
      allowNull: false // keep as false since it was NOT NULL in original migration
    });
    await queryInterface.changeColumn('companies', 'twitter_url', {
      type: Sequelize.TEXT,
      allowNull: true
    });
    await queryInterface.changeColumn('companies', 'facebook_url', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    // Contacts table updates
    await queryInterface.changeColumn('contacts', 'linkedin_url', {
      type: Sequelize.TEXT,
      allowNull: true
    });
    await queryInterface.changeColumn('contacts', 'website', {
      type: Sequelize.TEXT,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    // Revert Companies table
    await queryInterface.changeColumn('companies', 'company_linkedin_url', {
      type: Sequelize.STRING(255),
      allowNull: true
    });
    await queryInterface.changeColumn('companies', 'website', {
      type: Sequelize.STRING(255),
      allowNull: false
    });
    await queryInterface.changeColumn('companies', 'twitter_url', {
      type: Sequelize.STRING(255),
      allowNull: true
    });
    await queryInterface.changeColumn('companies', 'facebook_url', {
      type: Sequelize.STRING(255),
      allowNull: true
    });

    // Revert Contacts table
    await queryInterface.changeColumn('contacts', 'linkedin_url', {
      type: Sequelize.STRING(255),
      allowNull: true
    });
    await queryInterface.changeColumn('contacts', 'website', {
      type: Sequelize.STRING(255),
      allowNull: true
    });
  }
};
