/**
 * error-logger middleware
 *
 * Logs all HTTP 5xx responses with structured context for audit and debugging.
 * Runs after the downstream middleware stack resolves so it can inspect the
 * final response status.
 *
 * Each log entry includes:
 * - ISO timestamp
 * - HTTP method and request path
 * - Response status code
 * - Error message (from ctx.body or a generic fallback)
 * - Client IP address for audit trail
 *
 * Satisfies: Requirements 4.6 (5xx error logging), 4.7 (audit trail with IP)
 *
 * @example log output
 * [error-logger] 2024-01-15T10:23:45.123Z | POST /api/contact-form-submissions
 *   → 500 | "Internal Server Error" | IP: 203.0.113.42
 */

/** Shape of the JSON body Strapi returns for errors */
interface StrapiErrorBody {
  error?: {
    message?: string;
    name?: string;
  };
}

/**
 * Extract a human-readable error message from the response body.
 * Falls back to a generic string if the body is not a structured Strapi error.
 */
function extractErrorMessage(body: unknown): string {
  if (!body || typeof body !== 'object') {
    return 'Unknown error';
  }
  const errorBody = body as StrapiErrorBody;
  return (
    errorBody.error?.message ||
    errorBody.error?.name ||
    'Internal Server Error'
  );
}

/**
 * Resolve the real client IP, accounting for reverse-proxy headers set by Nginx.
 * Order of preference: X-Forwarded-For → X-Real-IP → socket remote address.
 */
function resolveClientIp(ctx: any): string {
  const forwarded = ctx.get('x-forwarded-for');
  if (forwarded) {
    // x-forwarded-for may be a comma-separated list; the first is the original client
    return forwarded.split(',')[0].trim();
  }
  return ctx.get('x-real-ip') || ctx.ip || 'unknown';
}

/**
 * Strapi v4 middleware factory.
 * Awaits the full request lifecycle then checks the response status.
 */
export default (config: unknown, { strapi }: { strapi: any }) => {
  return async (ctx: any, next: () => Promise<void>) => {
    // Let the rest of the middleware chain process the request first
    await next();

    const status: number = ctx.status ?? 0;

    // Only log server-side errors (5xx range)
    if (status >= 500 && status < 600) {
      const timestamp = new Date().toISOString();
      const method = ctx.method ?? 'UNKNOWN';
      const path = ctx.path ?? '/';
      const clientIp = resolveClientIp(ctx);
      const errorMessage = extractErrorMessage(ctx.body);

      strapi.log.error(
        `[error-logger] ${timestamp} | ${method} ${path} → ${status} | "${errorMessage}" | IP: ${clientIp}`
      );
    }
  };
};
