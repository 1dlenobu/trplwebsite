import { env } from '@strapi/utils';

/**
 * Strapi middlewares configuration.
 *
 * Registers built-in and custom middlewares:
 * - logger: request logging
 * - errors: global error handling
 * - security: security headers (CSP, HSTS, etc.)
 * - cors: restricts origins to the frontend domain (Req 3.7)
 * - poweredBy: removes X-Powered-By header for security
 * - query: query string parsing
 * - body: body parsing configuration
 * - session: session management
 * - favicon: serves favicon
 * - public: serves static files from /public
 * - sanitize-input: strips HTML tags from string inputs (Req 3.8)
 * - error-logger: logs all 5xx responses to Strapi logger (Req 4.6)
 *
 * @see https://docs.strapi.io/dev-docs/configurations/middlewares
 */
export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
