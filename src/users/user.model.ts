import {
  DataTypes,
  Model,
  Optional,
  Sequelize,
  ModelStatic,
} from 'sequelize';
import { Role } from '../_helpers/role';

// Full shape of a User record
export interface UserAttributes {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  passwordHash: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// id is optional on creation (auto-increment)
export type UserCreationAttributes = Optional<
  UserAttributes,
  'id' | 'createdAt' | 'updatedAt'
>;

// Sequelize Model class
export class UserModel
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: number;
  public firstName!: string;
  public lastName!: string;
  public email!: string;
  public role!: Role;
  public passwordHash!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Factory function — initializes the model against a Sequelize instance
export function initUserModel(sequelize: Sequelize): ModelStatic<UserModel> {
  UserModel.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      role: {
        type: DataTypes.ENUM(...Object.values(Role)),
        allowNull: false,
        defaultValue: Role.User,
      },
      passwordHash: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      defaultScope: {
        // Exclude passwordHash from default queries for security
        attributes: { exclude: ['passwordHash'] },
      },
    }
  );
  return UserModel;
}
