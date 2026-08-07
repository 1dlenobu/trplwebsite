/**
 * RBAC (Role-Based Access Control) configuration reference for Strapi.
 *
 * This file documents the three roles used by the TRPL Website backend
 * and the permissions each role should have. It acts as the single
 * source of truth for access control decisions and is used by:
 *   - The bootstrap seed script (src/index.ts)
 *   - The audit middleware (src/middlewares/set-permissions.ts)
 *   - Manual setup instructions (RBAC_SETUP.md)
 *
 * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5
 *
 * @see https://docs.strapi.io/dev-docs/plugins/users-permissions
 */

/** Content types managed by the TRPL Website. */
export type ContentType =
  | 'article'
  | 'faculty'
  | 'student-project'
  | 'facility'
  | 'homepage'
  | 'contact-form-submission';

/** Standard CRUD actions available on Strapi collection-type controllers. */
export type CrudAction = 'find' | 'findOne' | 'create' | 'update' | 'delete';

/** Describes which actions a role may perform on each content type. */
export interface RolePermissionMap {
  [contentType: string]: CrudAction[];
}

/**
 * Super_Admin role — full permissions on every content type.
 *
 * In Strapi the Super Admin role is typically managed via the Admin panel
 * and automatically has access to everything. This map is documented here
 * for completeness and reference.
 *
 * Requirement 4.1
 */
export const SUPER_ADMIN_PERMISSIONS: RolePermissionMap = {
  article: ['find', 'findOne', 'create', 'update', 'delete'],
  faculty: ['find', 'findOne', 'create', 'update', 'delete'],
  'student-project': ['find', 'findOne', 'create', 'update', 'delete'],
  facility: ['find', 'findOne', 'create', 'update', 'delete'],
  homepage: ['find', 'findOne', 'create', 'update', 'delete'],
  'contact-form-submission': ['find', 'findOne', 'create', 'update', 'delete'],
};

/**
 * Content_Editor role — can read and write content but cannot delete.
 *
 * Intended for staff who manage day-to-day content (articles, faculty profiles,
 * student projects, facilities). They may NOT:
 *   - Delete any content entry
 *   - Read or manage contact form submissions
 *   - Access user / role management
 *
 * Requirement 4.2
 */
export const CONTENT_EDITOR_PERMISSIONS: RolePermissionMap = {
  article: ['find', 'findOne', 'create', 'update'],
  faculty: ['find', 'findOne', 'create', 'update'],
  'student-project': ['find', 'findOne', 'create', 'update'],
  facility: ['find', 'findOne', 'create', 'update'],
  homepage: ['find', 'findOne', 'update'],
  // No access to contact form submissions — those are admin-only
};

/**
 * Public role — unauthenticated access for the Next.js frontend.
 *
 * Only read (GET) operations are allowed; the single write exception is
 * submitting the contact form via POST /api/contact-form-submissions.
 * All other endpoints require a valid JWT.
 *
 * Requirement 4.3, 4.4
 */
export const PUBLIC_PERMISSIONS: RolePermissionMap = {
  article: ['find', 'findOne'],
  faculty: ['find', 'findOne'],
  'student-project': ['find', 'findOne'],
  facility: ['find', 'findOne'],
  homepage: ['find'],
  'contact-form-submission': ['create'],
};

/**
 * Consolidated RBAC configuration object exported for consumption by
 * other modules (e.g., the audit middleware or test suites).
 */
const rbacConfig = {
  roles: {
    /**
     * Super_Admin: granted by the Strapi Admin panel automatically.
     * Documented here for reference only.
     */
    Super_Admin: {
      description: 'Full access to all content types and admin features.',
      permissions: SUPER_ADMIN_PERMISSIONS,
    },

    /**
     * Content_Editor: a custom Authenticated-type role to be created via
     * the Admin panel with the permissions listed here.
     */
    Content_Editor: {
      description:
        'Can create, read, and update content. Cannot delete entries or manage users.',
      permissions: CONTENT_EDITOR_PERMISSIONS,
    },

    /**
     * Public: the built-in unauthenticated role.
     * Permissions are seeded automatically by the bootstrap function in
     * src/index.ts.
     */
    Public: {
      description:
        'Unauthenticated access. Read-only for most content; POST allowed for contact form.',
      permissions: PUBLIC_PERMISSIONS,
    },
  },

  /**
   * Endpoints that are explicitly public (no JWT required).
   * Used by the audit middleware to decide whether to log a 401/403.
   */
  publicEndpoints: [
    // Articles
    { method: 'GET', path: '/api/articles' },
    { method: 'GET', path: '/api/articles/:id' },
    // Faculties
    { method: 'GET', path: '/api/faculties' },
    { method: 'GET', path: '/api/faculties/:id' },
    // Student Projects
    { method: 'GET', path: '/api/student-projects' },
    { method: 'GET', path: '/api/student-projects/:id' },
    // Facilities
    { method: 'GET', path: '/api/facilities' },
    { method: 'GET', path: '/api/facilities/:id' },
    // Homepage (Single Type)
    { method: 'GET', path: '/api/homepage' },
    // Contact Form — POST only
    { method: 'POST', path: '/api/contact-form-submissions' },
  ] as Array<{ method: string; path: string }>,

  /**
   * Endpoints that always require JWT authentication.
   * Requests without a valid token should be rejected with 401.
   */
  protectedEndpoints: [
    // Content mutations
    { method: 'POST', path: '/api/articles' },
    { method: 'PUT', path: '/api/articles/:id' },
    { method: 'DELETE', path: '/api/articles/:id' },
    { method: 'POST', path: '/api/faculties' },
    { method: 'PUT', path: '/api/faculties/:id' },
    { method: 'DELETE', path: '/api/faculties/:id' },
    { method: 'POST', path: '/api/student-projects' },
    { method: 'PUT', path: '/api/student-projects/:id' },
    { method: 'DELETE', path: '/api/student-projects/:id' },
    { method: 'POST', path: '/api/facilities' },
    { method: 'PUT', path: '/api/facilities/:id' },
    { method: 'DELETE', path: '/api/facilities/:id' },
    { method: 'PUT', path: '/api/homepage' },
    // Contact form submissions — read is admin-only
    { method: 'GET', path: '/api/contact-form-submissions' },
    { method: 'GET', path: '/api/contact-form-submissions/:id' },
    { method: 'DELETE', path: '/api/contact-form-submissions/:id' },
    // User management
    { method: 'GET', path: '/api/users/me' },
  ] as Array<{ method: string; path: string }>,
} as const;

export default rbacConfig;
