/**
 * Strapi admin panel customization entry point.
 *
 * Use this file to customize the Strapi admin panel:
 * - Add custom plugins / widgets
 * - Override admin panel locale/translations
 * - Configure admin menu items
 *
 * See: https://docs.strapi.io/dev-docs/admin-panel-customization
 */

export default {
  config: {
    // Custom admin panel head title
    head: {
      favicon: '/favicon.ico',
    },
    // Custom locales — add more as needed
    locales: ['id'],
    // Custom translations
    translations: {},
  },
  bootstrap() {
    // Runs after the admin panel app is bootstrapped.
  },
};
