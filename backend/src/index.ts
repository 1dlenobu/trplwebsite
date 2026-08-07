/**
 * Strapi application entry point.
 *
 * This file exposes lifecycle hooks that run at specific points during
 * the Strapi bootstrap process. Use these hooks to:
 * - Seed initial data
 * - Set up custom middleware
 * - Register custom logic that needs to run before/after Strapi starts
 *
 * @see https://docs.strapi.io/dev-docs/configurations/functions
 */

/**
 * Maps each content type (plural API ID) to the actions that
 * should be publicly accessible WITHOUT a JWT token.
 *
 * Only read (find / findOne) is allowed for most content types.
 * Contact form submissions additionally allow "create" (POST) for
 * the public to submit the contact form.
 */
const PUBLIC_PERMISSIONS: Record<string, string[]> = {
  article: ['find', 'findOne'],
  faculty: ['find', 'findOne'],
  'student-project': ['find', 'findOne'],
  facility: ['find', 'findOne'],
  homepage: ['find'],
  'contact-form-submission': ['create'],
};

/**
 * Builds the Strapi-compatible permissions array for the users-permissions
 * plugin from our flat PUBLIC_PERMISSIONS map.
 *
 * The resulting shape matches what `updateRole` expects:
 * {
 *   permissions: {
 *     'application::article.article': { controllers: { article: { find: { enabled: true }, ... } } },
 *     ...
 *   }
 * }
 */
function buildPublicPermissionsPayload(): Record<string, unknown> {
  const permissions: Record<string, unknown> = {};

  for (const [contentType, actions] of Object.entries(PUBLIC_PERMISSIONS)) {
    const controllerKey = `api::${contentType}.${contentType}`;
    const controllerActions: Record<string, { enabled: boolean }> = {};

    // Start with all known CRUD actions disabled
    for (const action of ['find', 'findOne', 'create', 'update', 'delete']) {
      controllerActions[action] = { enabled: actions.includes(action) };
    }

    permissions[controllerKey] = {
      controllers: {
        [contentType]: controllerActions,
      },
    };
  }

  return permissions;
}

/**
 * Checks whether public permissions have already been configured so the
 * bootstrap is idempotent — safe to run on every server start.
 *
 * We consider permissions "already configured" when the Public role has at
 * least one explicitly enabled permission persisted in the database.
 */
async function arePublicPermissionsConfigured(
  strapi: any
): Promise<boolean> {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({
      where: { type: 'public' },
      populate: ['permissions'],
    });

  if (!publicRole) return false;

  // If there are any enabled permissions already, skip re-seeding
  const permissions: Array<{ enabled: boolean }> =
    (publicRole as { permissions?: Array<{ enabled: boolean }> }).permissions ?? [];

  return permissions.some((p) => p.enabled);
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {
    // Custom service or controller registrations go here.
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * Configures the Public role permissions idempotently so that:
   *   - GET  /api/articles, /api/articles/:id          → public
   *   - GET  /api/faculties, /api/faculties/:id        → public
   *   - GET  /api/student-projects, /:id               → public
   *   - GET  /api/facilities, /api/facilities/:id      → public
   *   - GET  /api/homepage                             → public
   *   - POST /api/contact-form-submissions             → public
   *   - Everything else                                → requires JWT
   *
   * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5
   */
  async bootstrap({ strapi }: { strapi: any }) {
    try {
      // Only seed if the users-permissions plugin is available
      const usersPermissionsPlugin = strapi.plugins['users-permissions'];
      if (!usersPermissionsPlugin) {
        strapi.log.warn(
          '[bootstrap] users-permissions plugin not found — skipping RBAC seed.'
        );
        return;
      }

      // Idempotency check — do not overwrite manually configured permissions
      const alreadyConfigured = await arePublicPermissionsConfigured(strapi);
      if (alreadyConfigured) {
        strapi.log.info(
          '[bootstrap] Public role permissions already configured — skipping seed.'
        );
        return;
      }

      // Fetch the Public role record
      const publicRole = await strapi
        .query('plugin::users-permissions.role')
        .findOne({ where: { type: 'public' } });

      if (!publicRole) {
        strapi.log.error(
          '[bootstrap] Could not find the Public role — RBAC seed aborted.'
        );
        return;
      }

      strapi.log.info('[bootstrap] Configuring Public role permissions…');

      const permissionsPayload = buildPublicPermissionsPayload();

      await (
        usersPermissionsPlugin.services.role as {
          updateRole: (id: number, data: Record<string, unknown>) => Promise<void>;
        }
      ).updateRole((publicRole as { id: number }).id, {
        permissions: permissionsPayload,
      });

      strapi.log.info('[bootstrap] ✅ Public role permissions configured successfully.');

      // Log the permission summary for transparency
      for (const [contentType, actions] of Object.entries(PUBLIC_PERMISSIONS)) {
        strapi.log.info(
          `[bootstrap]   ${contentType}: ${actions.join(', ')} → public`
        );
      }
    } catch (err) {
      // Log but do not crash the server — permissions can be set manually
      strapi.log.error('[bootstrap] Failed to configure Public role permissions:', err);
    }
  },
};
