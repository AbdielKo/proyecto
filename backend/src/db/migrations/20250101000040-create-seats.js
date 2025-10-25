'use strict';
module.exports = {
  async up(qi, Sequelize) {
    await qi.createTable('seats', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      trufiId: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'trufis', key: 'id' }, onDelete: 'CASCADE' },
      number: { type: Sequelize.STRING(10), allowNull: false },
      available: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
  },
  async down(qi) { await qi.dropTable('seats'); }
};
