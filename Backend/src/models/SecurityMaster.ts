import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from "sequelize";
import { sequelize } from "../loaders/db";

type SecurityType = "STOCK" | "MF";

class SecurityMaster extends Model<
  InferAttributes<SecurityMaster>,
  InferCreationAttributes<SecurityMaster>
> {
  declare id: CreationOptional<number>;
  declare symbol: string;
  declare name: string;
  declare security_type: SecurityType;
  declare isin: string | null;
  declare exchange: string | null;
  declare last_price: number | null;
  declare last_updated: Date | null;
}

SecurityMaster.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    symbol: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    security_type: {
      type: DataTypes.ENUM("STOCK", "MF"),
      allowNull: false,
    },
    isin: {
      type: DataTypes.STRING(20),
      allowNull: true,
      unique: true,
    },
    exchange: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    last_price: {
      type: DataTypes.DECIMAL(15, 4),
      allowNull: true,
    },
    last_updated: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "securities_master",
    timestamps: false,
  }
);

export default SecurityMaster;
