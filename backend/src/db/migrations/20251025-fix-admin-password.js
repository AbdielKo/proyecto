"use strict";

const bcrypt = require("bcryptjs");

module.exports = {
  async up(queryInterface) {
    const hash = bcrypt.hashSync("Admin123!", 10);
    await queryInterface.sequelize.query(
      `UPDATE users SET "passwordHash" = :hash WHERE email = 'admin@eterazama.bo';`,
      { replacements: { hash } }
    );
  },
  async down() {
    return;
  },
};
