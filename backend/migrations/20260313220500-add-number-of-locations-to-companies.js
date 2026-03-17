'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('companies', 'number_of_locations', {
      type: Sequelize.INTEGER,
      allowNull: true,
      after: 'locations_details'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('companies', 'number_of_locations');
  }
};
