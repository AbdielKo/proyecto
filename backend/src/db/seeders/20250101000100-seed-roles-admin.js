'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(qi) {
    await qi.bulkInsert('roles', [
      { name: 'ADMIN', createdAt: new Date(), updatedAt: new Date() },
      { name: 'CHOFER', createdAt: new Date(), updatedAt: new Date() },
      { name: 'SECRETARIA', createdAt: new Date(), updatedAt: new Date() },
      { name: 'USUARIO', createdAt: new Date(), updatedAt: new Date() }
    ]);

    const inserted = await qi.bulkInsert('users', [{
      email: 'admin@eterazama.bo',
      passwordHash: bcrypt.hashSync('Admin123!', 10),
      fullName: 'Administrador',
      active: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }], { returning: ['id'] });

    const adminId = Array.isArray(inserted) ? (inserted[0]?.id ?? 1) : 1;

    const [role] = await qi.sequelize.query(
      "SELECT id FROM roles WHERE name='ADMIN' LIMIT 1",
      { type: qi.sequelize.QueryTypes.SELECT }
    );

    await qi.bulkInsert('user_roles', [{
      userId: adminId,
      roleId: role.id,
      createdAt: new Date(),
      updatedAt: new Date()
    }]);
  },

  async down(qi) {
    await qi.bulkDelete('user_roles', null, {});
    await qi.bulkDelete('users', { email: 'admin@eterazama.bo' }, {});
    await qi.bulkDelete('roles', null, {});
  }
};
