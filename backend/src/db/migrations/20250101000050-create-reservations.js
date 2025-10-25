'use strict';
module.exports = {
  async up(qi, Sequelize) {
    await qi.createTable('reservations', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      userId: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
      trufiId: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'trufis', key: 'id' }, onDelete: 'CASCADE' },
      seatId: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'seats', key: 'id' }, onDelete: 'CASCADE' },
      date: { type: Sequelize.DATE, allowNull: false },
      status: { type: Sequelize.ENUM('PENDING','PAID','CANCELLED'), allowNull: false, defaultValue: 'PENDING' },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
    await qi.addIndex('reservations', ['trufiId','seatId','date'], { unique: true, name: 'uniq_trufi_seat_date' });
  },
  async down(qi) { await qi.dropTable('reservations'); }
};
