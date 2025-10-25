'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('trufis', 'queuePosition', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0
    });
    await queryInterface.addColumn('trufis', 'activeWindow', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    });
    await queryInterface.addColumn('trufis', 'inRoute', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('trufis', 'queuePosition');
    await queryInterface.removeColumn('trufis', 'activeWindow');
    await queryInterface.removeColumn('trufis', 'inRoute');
  }
};
