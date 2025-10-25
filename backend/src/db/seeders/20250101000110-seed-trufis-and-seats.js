'use strict';

module.exports = {
  async up(qi) {
    // 2 trufis de ejemplo
    const now = new Date();
    const trufis = [
      { code: 'T-001', route: 'Eterazama - Cochabamba', active: true, createdAt: now, updatedAt: now },
      { code: 'T-002', route: 'Cochabamba - Eterazama', active: true, createdAt: now, updatedAt: now }
    ];
    const inserted = await qi.bulkInsert('trufis', trufis, { returning: ['id','code'] });

    const trufiRows = Array.isArray(inserted) ? inserted : [];
    const trufiId1 = trufiRows[0]?.id ?? 1;
    const trufiId2 = trufiRows[1]?.id ?? 2;

    // 12 asientos por trufi
    const makeSeats = (trufiId) => {
      const arr = [];
      for (let i = 1; i <= 12; i++) {
        arr.push({ trufiId, number: `${i}`, available: true, createdAt: now, updatedAt: now });
      }
      return arr;
    };
    await qi.bulkInsert('seats', [...makeSeats(trufiId1), ...makeSeats(trufiId2)]);
  },

  async down(qi) {
    await qi.bulkDelete('seats', null, {});
    await qi.bulkDelete('trufis', null, {});
  }
};
