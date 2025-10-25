"use strict";
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("roles", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      name: {
        type: Sequelize.ENUM("ADMIN", "CHOFER", "SECRETARIA", "USUARIO"),
        allowNull: false,
        unique: true,
      },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable("roles");
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_roles_name";');
  },
};
