import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

interface TrufiAttrs {
  id: number;
  code: string;
  route?: string | null;
  active: boolean;
  queuePosition: number;
  activeWindow: boolean; // azul si true
  inRoute: boolean;
}

type TrufiCreation = Optional<
  TrufiAttrs,
  'id' | 'route' | 'queuePosition' | 'activeWindow' | 'inRoute'
>;

export class Trufi extends Model<TrufiAttrs, TrufiCreation> implements TrufiAttrs {
  public id!: number;
  public code!: string;
  public route!: string | null;
  public active!: boolean;
  public queuePosition!: number;
  public activeWindow!: boolean;
  public inRoute!: boolean;
}

// 👇 NO importamos sequelize aquí. Lo recibimos desde models/index.ts
export function initTrufi(sequelize: Sequelize) {
  Trufi.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      code: { type: DataTypes.STRING(50), allowNull: false },
      route: { type: DataTypes.STRING(100), allowNull: true },
      active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
      queuePosition: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      activeWindow: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      inRoute: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    },
    { sequelize, tableName: 'trufis', modelName: 'Trufi' }
  );
  return Trufi;
}

export default Trufi;
