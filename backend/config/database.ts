import { env } from '@strapi/utils';
import path from 'path';

/**
 * Database configuration for Strapi v4+.
 * Uses PostgreSQL in production/staging via environment variables.
 * Falls back to SQLite for local development if DATABASE_CLIENT is not set to 'postgres'.
 *
 * Required env vars for PostgreSQL:
 *   DATABASE_HOST, DATABASE_PORT, DATABASE_NAME,
 *   DATABASE_USERNAME, DATABASE_PASSWORD, DATABASE_SSL
 *
 * @see https://docs.strapi.io/dev-docs/configurations/database
 */

const dbClient = env('DATABASE_CLIENT', 'postgres');

const sqliteConfig = {
  connection: {
    filename: path.join(
      __dirname,
      '..',
      '..',
      env('DATABASE_FILENAME', '.tmp/data.db') || '.tmp/data.db'
    ),
  },
  useNullAsDefault: true,
};

const postgresConfig = {
  connection: {
    host: env('DATABASE_HOST', '127.0.0.1'),
    port: env.int('DATABASE_PORT', 5432),
    database: env('DATABASE_NAME', 'trpl_website'),
    user: env('DATABASE_USERNAME', 'strapi'),
    password: env('DATABASE_PASSWORD', 'strapi'),
    ssl: env.bool('DATABASE_SSL', false)
      ? { rejectUnauthorized: env.bool('DATABASE_SSL_SELF_SIGNED', false) }
      : false,
  },
};

export default ({ env: _env }: { env: typeof env }) => ({
  connection: {
    client: dbClient,
    ...(dbClient === 'postgres' ? postgresConfig : sqliteConfig),
    acquireConnectionTimeout: env.int('DATABASE_CONNECTION_TIMEOUT', 60000),
    pool: {
      min: env.int('DATABASE_POOL_MIN', 2),
      max: env.int('DATABASE_POOL_MAX', 10),
    },
    debug: false,
  },
});
