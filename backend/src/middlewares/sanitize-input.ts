/**
 * sanitize-input middleware
 *
 * Strips HTML tags from all string fields in the request body to prevent
 * XSS and HTML injection attacks. Applies recursively to nested objects
 * and arrays.
 *
 * Satisfies: Requirements 3.8 (input sanitization)
 *
 * @example
 * // Input:  { "name": "<b>Alice</b>", "tags": ["<i>JS</i>", "Node"] }
 * // Output: { "name": "Alice",        "tags": ["JS", "Node"] }
 */

/**
 * Recursively strip HTML tags from every string value in an object or array.
 * Non-string primitives and null/undefined values are left untouched.
 *
 * @param value   - The value to sanitize (any type)
 * @param logger  - Strapi logger instance for debug output
 * @param path    - Dot-notation path for debug logging (internal use)
 * @returns       The sanitized value (same structure, HTML tags removed from strings)
 */
function sanitizeValue(
  value: unknown,
  logger: any,
  path = ''
): unknown {
  if (typeof value === 'string') {
    const sanitized = value.replace(/<[^>]*>/g, '');
    if (sanitized !== value) {
      logger.debug(`[sanitize-input] Sanitized field "${path}": HTML tags stripped`);
    }
    return sanitized;
  }

  if (Array.isArray(value)) {
    return value.map((item, index) =>
      sanitizeValue(item, logger, `${path}[${index}]`)
    );
  }

  if (value !== null && typeof value === 'object') {
    const sanitizedObj: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      sanitizedObj[key] = sanitizeValue(
        val,
        logger,
        path ? `${path}.${key}` : key
      );
    }
    return sanitizedObj;
  }

  // Primitives (number, boolean, null, undefined) — pass through unchanged
  return value;
}

/**
 * Strapi v4 middleware factory.
 * Mutates ctx.request.body in-place before passing control to the next middleware.
 */
export default (config: unknown, { strapi }: { strapi: any }) => {
  return async (ctx: any, next: () => Promise<void>) => {
    if (ctx.request.body && typeof ctx.request.body === 'object') {
      ctx.request.body = sanitizeValue(
        ctx.request.body,
        strapi.log
      ) as Record<string, unknown>;
    }
    await next();
  };
};
