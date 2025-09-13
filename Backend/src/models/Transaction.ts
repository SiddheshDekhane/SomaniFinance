import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from "sequelize";
import { sequelize } from "../loaders/db";
import { User } from "./User";
import SecurityMaster from "./SecurityMaster";

type TransactionType = "BUY" | "SELL";

class Transaction extends Model<
  InferAttributes<Transaction>,
  InferCreationAttributes<Transaction>
> {
  declare id: CreationOptional<number>;
  declare user_id: number;
  declare security_id: number;
  declare transaction_type: TransactionType;
  declare transaction_date: Date;
  declare quantity: number;
  declare price_per_unit: number;
  declare total_amount: number;
  declare source: string;
}

Transaction.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    security_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: SecurityMaster,
        key: "id",
      },
    },
    transaction_type: {
      type: DataTypes.ENUM("BUY", "SELL"),
      allowNull: false,
    },
    transaction_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.DECIMAL(15, 4),
      allowNull: false,
    },
    price_per_unit: {
      type: DataTypes.DECIMAL(15, 4),
      allowNull: false,
    },
    total_amount: {
      type: DataTypes.DECIMAL(20, 4),
      allowNull: false,
    },
    source: {
      type: DataTypes.STRING(50),
      defaultValue: "MANUAL",
    },
  },
  {
    sequelize,
    tableName: "transactions",
    timestamps: false,
  }
);

// Define associations
Transaction.belongsTo(User, { foreignKey: "user_id" });
Transaction.belongsTo(SecurityMaster, { foreignKey: "security_id" });
User.hasMany(Transaction, { foreignKey: "user_id" });
SecurityMaster.hasMany(Transaction, { foreignKey: "security_id" });

export default Transaction;
