import { DataTypes, Model, Sequelize } from 'sequelize';

export class Role extends Model {
  public id!: number;
  public name!: 'ADMIN' | 'CHOFER' | 'SECRETARIA' | 'USUARIO';
}

export const initRole = (sequelize: Sequelize) => {
  Role.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.ENUM('ADMIN', 'CHOFER', 'SECRETARIA', 'USUARIO'), allowNull: false, unique: true },
    },
    { sequelize, tableName: 'roles' }
  );
};
