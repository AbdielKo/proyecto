"use strict";
module.exports = {
  async up(queryInterface) {
    const roles = ["ADMIN", "CHOFER", "SECRETARIA", "USUARIO"];
    for (const name of roles) {
      await queryInterface.sequelize.query(
        `INSERT INTO roles (name, "createdAt", "updatedAt")
         VALUES (:name, NOW(), NOW())
         ON CONFLICT (name) DO NOTHING`,
        { replacements: { name } }
      );
    }
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete("roles", null, {});
  },
};
