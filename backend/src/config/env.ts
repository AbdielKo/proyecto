import 'dotenv/config';

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  jwtSecret: process.env.JWT_SECRET ?? 'change_me',
  jwtExpires: process.env.JWT_EXPIRES ?? '7d',
  pg: {
    host: process.env.PG_HOST!,
    port: Number(process.env.PG_PORT ?? 5432),
    db: process.env.PG_DB!,
    user: process.env.PG_USER!,
    pass: process.env.PG_PASSWORD!,
  },
};
