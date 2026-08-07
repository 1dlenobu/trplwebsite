import { env } from '@strapi/utils';

/**
 * Strapi server configuration.
 * Controls host, port, app keys, admin JWT secret, and API token salt.
 *
 * All sensitive values MUST be supplied via environment variables.
 * Never commit actual secret values — use .env.example as a template.
 *
 * @see https://docs.strapi.io/dev-docs/configurations/server
 */
export default ({ env: _env }: { env: typeof env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  url: env('PUBLIC_URL', 'http://localhost:1337'),
  app: {
    /**
     * APP_KEYS must be a comma-separated list of at least 2 random strings.
     * Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
     */
    keys: env.array('APP_KEYS', ['defaultKey1', 'defaultKey2']),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
