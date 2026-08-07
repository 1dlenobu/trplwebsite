import { env } from '@strapi/utils';

/**
 * Strapi admin panel configuration.
 * Controls the JWT secret used for admin authentication tokens.
 *
 * ADMIN_JWT_SECRET must be set in production via environment variables.
 *
 * @see https://docs.strapi.io/dev-docs/configurations/admin-panel
 */
export default ({ env: _env }: { env: typeof env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'default-admin-jwt-secret-change-in-production'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'default-api-token-salt-change-in-production'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT', 'default-transfer-token-salt-change-in-production'),
    },
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },
});
