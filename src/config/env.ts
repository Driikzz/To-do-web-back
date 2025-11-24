import dotenv from 'dotenv';

dotenv.config();

type EnvConfig = {
  nodeEnv: string;
  port: number;
  mongoUri: string;
  jwtSecret: string;
};

const env: EnvConfig = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT) || 4000,
  mongoUri: process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/todo',
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
};

export default env;

