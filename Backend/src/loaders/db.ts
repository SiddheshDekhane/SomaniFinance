import { Sequelize } from "sequelize";
import { Config } from "../config";
import { dbConfig } from "../config/dbConfig";

const env = Config.NODE_ENV || "development";
const configDB = dbConfig[env];

export const sequelize = new Sequelize(
  configDB.database,
  configDB.username,
  configDB.password,
  {
    host: configDB.host,
    port: configDB.port,
    dialect: configDB.dialect,
    logging: env === "development" ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);
