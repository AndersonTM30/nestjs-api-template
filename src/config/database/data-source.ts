import * as dotenv from 'dotenv';
import { join } from 'path';
import 'reflect-metadata';
import { DataSource } from 'typeorm';

const envFile = `.env${process.env.NODE_ENV ? '.' + process.env.NODE_ENV : ''}`;
dotenv.config({ path: envFile });

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [join(__dirname, '../../**/*.entity.{js,ts}')],
  migrations: [join(__dirname, '../../migrations/*.{js,ts}')],
  migrationsTableName: 'migrations',
  logging: process.env.DB_LOGGING === 'true' ? true : ['error'],
  synchronize: false,
});
