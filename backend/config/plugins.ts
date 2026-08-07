import { env } from '@strapi/utils';

/**
 * Strapi plugins configuration.
 *
 * Configured plugins:
 * - users-permissions: user authentication and role management (RBAC)
 * - i18n: internationalization (disabled by default for this project)
 * - upload: media file upload configuration
 * - rate-limiter: API rate limiting to prevent abuse (Req 3.7)
 *
 * @see https://docs.strapi.io/dev-docs/configurations/plugins
 */
export default ({ env: _env }: { env: typeof env }) => ({
  'users-permissions': {
    config: {
      jwt: {
        /**
         * JWT_SECRET is used to sign user authentication tokens (not admin tokens).
         * Must be set via environment variable in production.
         */
        secret: env('JWT_SECRET', 'default-jwt-secret-change-in-production'),
        /**
         * Token expiry: 30 days by default.
         * Reduce in high-security environments.
         */
        expiresIn: env('JWT_EXPIRES_IN', '30d'),
      },
    },
  },
  i18n: {
    enabled: false,
  },
  upload: {
    config: {
      /**
       * Set UPLOAD_PROVIDER to 'aws-s3' for production S3 storage.
       * Default 'local' stores files in /public/uploads.
       */
      provider: env('UPLOAD_PROVIDER', 'local'),
      providerOptions: {},
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
  /**
   * Rate limiter plugin — prevents API abuse by limiting requests per time window.
   * Applies to all API routes.
   *
   * Configuration:
   * - interval: 1-minute rolling window
   * - max: 100 requests per window per IP
   * - delayAfter: start delaying responses after 1st request (no delay in practice,
   *   use with timeWait for throttling before hard block)
   * - timeWait: 3-second delay imposed when limit is exceeded
   *
   * @see https://github.com/titouancreach/strapi-plugin-rate-limiter
   */
  'rate-limiter': {
    enabled: false, // Disabled for now - plugin not available in current Strapi version
    config: {
      interval: { min: 1 },   // 1-minute rolling window
      max: 100,                // max 100 requests per minute per IP
      delayAfter: 1,           // start delay enforcement from 1st request
      timeWait: 3 * 1000,      // 3-second wait when rate limit is exceeded (ms)
      message: 'Too many requests, please try again later.',
    },
  },
});
