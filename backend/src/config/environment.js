import dotenv from 'dotenv';

dotenv.config();

const NODE_ENV = process.env.NODE_ENV || 'development';

const JWT_SECRET = process.env.JWT_SECRET || (NODE_ENV !== 'production' ? 'dev-jwt-secret-change-me' : undefined);

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required in production');
}

const env = {
  PORT: parseInt(process.env.PORT, 10) || 3001,
  NODE_ENV,
  JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
  DB_PATH: process.env.DB_PATH || './database.sqlite',
};

export default env;
