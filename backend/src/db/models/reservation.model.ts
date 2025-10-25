import { DataTypes, Model, Sequelize, Optional } from 'sequelize';

interface ReservationAttrs {
  id: number;
  userId: number;
  trufiId: number;
  seatId: number;
  date: Date;
  status: 'PENDING' | 'PAID' | 'CANCELLED';
}
type ReservationCreation = Optional<ReservationAttrs, 'id' | 'status'>;

export class Reservation extends Model<ReservationAttrs, ReservationCreation> implements ReservationAttrs {
  id!: number; userId!: number; trufiId!: number; seatId!: number; date!: Date; status!: 'PENDING'|'PAID'|'CANCELLED';
}

export const initReservation = (sequelize: Sequelize) => {
  Reservation.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    trufiId: { type: DataTypes.INTEGER, allowNull: false },
    seatId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false },
    status: { type: DataTypes.ENUM('PENDING','PAID','CANCELLED'), allowNull: false, defaultValue: 'PENDING' }
  }, { sequelize, tableName: 'reservations' });
};
