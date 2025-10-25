import { DataTypes, Model, Sequelize, Optional } from 'sequelize';

interface UserAttributes {
  id: number;
  email: string;
  passwordHash: string;
  fullName: string;
  active: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
type UserCreation = Optional<UserAttributes, 'id' | 'active'>;

export class User extends Model<UserAttributes, UserCreation> implements UserAttributes {
  public id!: number;
  public email!: string;
  public passwordHash!: string;
  public fullName!: string;
  public active!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

export const initUser = (sequelize: Sequelize) => {
  User.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING(120), allowNull: false },
    fullName: { type: DataTypes.STRING(120), allowNull: false },
    active: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  }, { sequelize, tableName: 'users' });
};
