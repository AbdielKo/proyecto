import { DataTypes, Model, Sequelize, Optional } from 'sequelize';

interface SeatAttrs {
  id: number;
  trufiId: number;
  number: string;     // "1A", "2B", etc.
  available: boolean;
}
type SeatCreation = Optional<SeatAttrs, 'id' | 'available'>;

export class Seat extends Model<SeatAttrs, SeatCreation> implements SeatAttrs {
  id!: number; trufiId!: number; number!: string; available!: boolean;
}

export const initSeat = (sequelize: Sequelize) => {
  Seat.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    trufiId: { type: DataTypes.INTEGER, allowNull: false },
    number: { type: DataTypes.STRING(10), allowNull: false },
    available: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  }, { sequelize, tableName: 'seats' });
};
