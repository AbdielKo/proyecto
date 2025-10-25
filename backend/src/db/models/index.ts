import { Sequelize } from 'sequelize';
import { env } from '../../config/env';
import { initUser, User } from './user.model';
import { initRole, Role } from './role.model';
import { initTrufi, Trufi } from './trufi.model';
import { initSeat, Seat } from './seat.model';
import { initReservation, Reservation } from './reservation.model';

export const sequelize = new Sequelize(env.pg.db, env.pg.user, env.pg.pass, {
  host: env.pg.host,
  port: env.pg.port,
  dialect: 'postgres',
  logging: false,
});

initUser(sequelize);
initRole(sequelize);
initTrufi(sequelize);
initSeat(sequelize);
initReservation(sequelize);

// Asociaciones necesarias para auth:
User.belongsToMany(Role, { through: 'user_roles', foreignKey: 'userId', otherKey: 'roleId', as: 'Roles' });
Role.belongsToMany(User, { through: 'user_roles', foreignKey: 'roleId', otherKey: 'userId', as: 'Users' });

// Asociaciones del dominio:
Trufi.hasMany(Seat, { foreignKey: 'trufiId' });
Seat.belongsTo(Trufi, { foreignKey: 'trufiId' });

User.hasMany(Reservation, { foreignKey: 'userId' });
Reservation.belongsTo(User, { foreignKey: 'userId' });

Seat.hasMany(Reservation, { foreignKey: 'seatId' });
Reservation.belongsTo(Seat, { foreignKey: 'seatId' });

Trufi.hasMany(Reservation, { foreignKey: 'trufiId' });
Reservation.belongsTo(Trufi, { foreignKey: 'trufiId' });

export { User, Role, Trufi, Seat, Reservation };
