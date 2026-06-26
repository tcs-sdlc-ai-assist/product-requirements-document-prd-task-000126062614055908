import { Sequelize } from 'sequelize';
import env from './environment.js';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: env.DB_PATH,
  logging: env.NODE_ENV === 'production' ? false : false,
});

export default sequelize;
