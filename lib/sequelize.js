import { Sequelize } from "sequelize";
import mysql2 from "mysql2";

const globalForSequelize = globalThis;

function createSequelize() {
  if (process.env.DATABASE_URL) {
    return new Sequelize(process.env.DATABASE_URL, {
      dialect: "mysql",
      dialectModule: mysql2,
      logging: false,
    });
  }

  return new Sequelize(
    process.env.MYSQL_DATABASE || "cantt_icon",
    process.env.MYSQL_USER || "root",
    process.env.MYSQL_PASSWORD || "",
    {
      host: process.env.MYSQL_HOST || "127.0.0.1",
      port: Number(process.env.MYSQL_PORT || 3306),
      dialect: "mysql",
      dialectModule: mysql2,
      logging: false,
      pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
    },
  );
}

export const sequelize = globalForSequelize.__canttSequelize || createSequelize();

if (process.env.NODE_ENV !== "production") {
  globalForSequelize.__canttSequelize = sequelize;
}
