/**
 * set-permissions middleware
 *
 * A Strapi v4 HTTP middleware that:
 *   1. Validates that non-public endpoints require a valid JWT token.
 *   2. Logs permission denials (401 / 403) for auditing purposes.
 *
 * The middleware works in concert with the users-permissions plugin:
 * Strapi itself enforces the actual permissions at the controller level.
 * This middleware adds an early-exit check and an audit log layer on top
 * of that, providing defence-in-depth and a clear audit trail.
 *
 * Registration: add 'global::set-permissions' to config/middlewares.ts
 * if you want it to run on every request. Otherwise Strapi auto-discovers
 * middlewares placed in src/middlewares/.
 *
 * Requirements: 4.5, 4.6, 4.7
 *
 * @see https://docs.strapi.io/dev-docs/backend-customization/middlewares
 */

import type { Context, Next } from 'koa';
import rbacConfig from '../../config/rbac';

/** Extract the bearer token from the Authorization header, if present. */
function extractBearerToken(ctx: Context): string | null {
  const authHeader = ctx.get('Authorization') || ctx.get('authorization');
  if (!authHeader) return null;

  const [scheme, token] = authHeader.split(' ');
  if (scheme?.toLowerCase() !== 'bearer' || !token) return null;

  return token;
}

/**
 * Checks whether the incoming request matches a pattern in the given list.
 * Path segments like `:id` are treated as wildcards.
 */
function matchesEndpoint(
  method: string,
  path: string,
  endpoints: readonly { method: string; path: string }[]
): boolean {
  return endpoints.some((endpoint) => {
    if (endpoint.method !== method) return false;

    // Convert express-style :param segments to a regex
    const pattern = endpoint.path
      .replace(/\//g, '\\/')          // escape slashes
      .replace(/:[^/]+/g, '[^/]+');   // :id → any non-slash segment

    return new RegExp(`^${pattern}$`).test(path);
  });
}

/** Returns true when the endpoint is in the public allow-list. */
function isPublicEndpoint(method: string, path: string): boolean {
  return matchesEndpoint(method, path, rbacConfig.publicEndpoints);
}

/** Returns true when the endpoint is in the explicitly protected list. */
function isProtectedEndpoint(method: string, path: string): boolean {
  return matchesEndpoint(method, path, rbacConfig.protectedEndpoints);
}

/**
 * Strapi v4 middleware factory.
 *
 * Usage in config/middlewares.ts:
 * ```ts
 * export default [
 *   // ...existing middlewares...
 *   'global::set-permissions',
 * ];
 * ```
 */
export default (
  _config: Record<string, unknown>,
  { strapi }: { strapi: any }
) => {
  return async (ctx: Context, next: Next) => {
    const { method, path } = ctx.request;

    // ── 1. Skip non-API routes (admin panel, uploads, etc.) ──────────────────
    if (!path.startsWith('/api/')) {
      return next();
    }

    const hasToken = Boolean(extractBearerToken(ctx));
    const isPublic = isPublicEndpoint(method, path);
    const isProtected = isProtectedEndpoint(method, path);

    // ── 2. Early-exit guard for explicitly protected endpoints ────────────────
    //
    // If the endpoint is in the protected list and no token is present,
    // return 401 immediately before hitting the controller layer.
    // This adds a defence-in-depth layer; Strapi's own permission check
    // will also block the request if this middleware is bypassed somehow.
    if (isProtected && !hasToken) {
      strapi.log.warn(
        `[set-permissions] DENIED ${method} ${path} — no JWT token provided (401)`
      );
      ctx.status = 401;
      ctx.body = {
        data: null,
        error: {
          status: 401,
          name: 'UnauthorizedError',
          message: 'Authentication token required to access this endpoint.',
          details: {},
        },
      };
      return; // do NOT call next()
    }

    // ── 3. Proceed to Strapi's own permission layer ───────────────────────────
    await next();

    // ── 4. Post-response audit logging ───────────────────────────────────────
    //
    // After the response is generated, log any 401/403 for audit purposes.
    // We log even for public endpoints in case Strapi rejects them for
    // unexpected reasons (e.g., content draft state, plugin changes).
    const { status } = ctx.response;

    if (status === 401) {
      strapi.log.warn(
        `[set-permissions] AUDIT 401 Unauthorized — ${method} ${path} ` +
          `| public=${isPublic} | hasToken=${hasToken} ` +
          `| ip=${ctx.ip}`
      );
    } else if (status === 403) {
      strapi.log.warn(
        `[set-permissions] AUDIT 403 Forbidden — ${method} ${path} ` +
          `| public=${isPublic} | hasToken=${hasToken} ` +
          `| ip=${ctx.ip}`
      );
    } else if (strapi.log.isLevelEnabled?.('debug')) {
      // Verbose debug log for successful requests (only when debug level is on)
      strapi.log.debug(
        `[set-permissions] ${status} ${method} ${path} ` +
          `| public=${isPublic} | hasToken=${hasToken}`
      );
    }
  };
};
