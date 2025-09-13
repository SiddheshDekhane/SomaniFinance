import { Config } from "../config";

const baseConfig = {
  username: Config.DB_USER,
  password: Config.DB_PASS,
  host: Config.DB_HOST,
  port: Config.DB_PORT,
  dialect: "mysql",
};

export const dbConfig: any = {
  development: {
    ...baseConfig,
    database: Config.DB_NAME,
  },
  test: {
    ...baseConfig,
  },
  production: {
    ...baseConfig,
  },
};
