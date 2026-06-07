import "reflect-metadata";
import { DataSource } from "typeorm";
import path = require("path");

const databasePath = path.resolve(
  __dirname,
  "../../../../../../database/dt-money.sqlite",
);

export const DtMoneyDataSource = new DataSource({
  type: "sqlite",
  database: databasePath,
  synchronize: false,
  logging: false,
  entities: [path.resolve(__dirname, "entities", "*.{ts,js}")],
  migrations: [path.resolve(__dirname, "migrations", "*.{ts,js}")],
  subscribers: [],
});
