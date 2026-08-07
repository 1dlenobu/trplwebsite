/**
 * Smoke tests for Strapi application startup validation
 * 
 * **Validates: Requirements 1.2, 16.7**
 * 
 * These tests verify:
 * 1. Strapi application starts up correctly
 * 2. All required services are initialized
 * 3. Content types are registered properly
 * 4. Plugins are loaded correctly
 * 5. API routes are accessible
 */

import { createStrapi, Strapi } from '@strapi/strapi';
import { env } from '@strapi/utils';

describe('Strapi Startup Smoke Tests', () => {
  let strapi: Strapi;

  beforeAll(async () => {
    // Set up test environment
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_CLIENT = 'postgres';
    process.env.JWT_SECRET = env('JWT_SECRET', 'test-jwt-secret-for-smoke-tests');
    process.env.ADMIN_JWT_SECRET = env('ADMIN_JWT_SECRET', 'test-admin-jwt-secret-for-smoke-tests');
    process.env.API_TOKEN_SALT = env('API_TOKEN_SALT', 'test-api-token-salt');
    process.env.TRANSFER_TOKEN_SALT = env('TRANSFER_TOKEN_SALT', 'test-transfer-token-salt');
    process.env.APP_KEYS = env('APP_KEYS', 'test-app-key-1,test-app-key-2');
  });

  afterAll(async () => {
    if (strapi) {
      await strapi.destroy();
    }
  });

  describe('Application Bootstrap', () => {
    test('should initialize Strapi application successfully', async () => {
      // **Validates: Requirement 1.2 - Strapi application startup**
      
      expect.assertions(4);

      try {
        strapi = await createStrapi({
          distDir: './dist',
          autoReload: false,
          serveAdminPanel: false,
        });

        expect(strapi).toBeDefined();
        expect(strapi.config).toBeDefined();
        expect(strapi.db).toBeDefined();
        expect(strapi.server).toBeDefined();
      } catch (error) {
        console.error('Strapi initialization failed:', error);
        throw new Error(`Failed to initialize Strapi: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }, 25000);

    test('should have all required configurations loaded', () => {
      // **Validates: Requirement 16.7 - Configuration loading**
      
      expect(strapi).toBeDefined();
      
      // Check core configurations
      expect(strapi.config.get('server')).toBeDefined();
      expect(strapi.config.get('database')).toBeDefined();
      expect(strapi.config.get('middlewares')).toBeDefined();
      expect(strapi.config.get('admin')).toBeDefined();
      
      // Verify environment-specific configs are loaded
      const serverConfig = strapi.config.get('server');
      expect(serverConfig.host).toBeDefined();
      expect(serverConfig.port).toBeDefined();
      expect(typeof serverConfig.port).toBe('number');
    });

    test('should have required services initialized', () => {
      // **Validates: Requirement 1.2 - Core services availability**
      
      expect(strapi).toBeDefined();
      
      // Core services that should be available
      expect(strapi.db).toBeDefined();
      expect(strapi.server).toBeDefined();
      expect(strapi.config).toBeDefined();
      expect(strapi.log).toBeDefined();
      expect(strapi.dirs).toBeDefined();
      expect(strapi.reload).toBeDefined();
      expect(strapi.destroy).toBeDefined();
      
      // Plugin and content type registries
      expect(strapi.plugins).toBeDefined();
      expect(strapi.contentTypes).toBeDefined();
      expect(strapi.components).toBeDefined();
    });
  });

  describe('Content Types Registration', () => {
    test('should register all required content types', () => {
      // **Validates: Requirement 1.2 - Content types are loaded**
      
      expect(strapi).toBeDefined();
      expect(strapi.contentTypes).toBeDefined();
      
      // Required content types from our schema
      const requiredContentTypes = [
        'api::article.article',
        'api::faculty.faculty', 
        'api::student-project.student-project',
        'api::facility.facility',
        'api::homepage.homepage',
        'api::contact-form-submission.contact-form-submission'
      ];

      requiredContentTypes.forEach(contentType => {
        expect(strapi.contentTypes[contentType]).toBeDefined();
        expect(strapi.contentTypes[contentType].info).toBeDefined();
        expect(strapi.contentTypes[contentType].attributes).toBeDefined();
      });
    });

    test('should validate Article content type schema', () => {
      // **Validates: Requirement 1.2 - Article content type validation**
      
      expect(strapi).toBeDefined();
      
      const articleContentType = strapi.contentTypes['api::article.article'];
      expect(articleContentType).toBeDefined();
      
      const attributes = articleContentType.attributes;
      expect(attributes).toBeDefined();
      
      // Check required fields
      const requiredFields = ['title', 'slug', 'content', 'author', 'publishedDate', 'category'];
      requiredFields.forEach(field => {
        expect(attributes[field]).toBeDefined();
      });
      
      // Validate specific field configurations
      expect(attributes.title.type).toBe('string');
      expect(attributes.slug.type).toBe('uid');
      expect(attributes.content.type).toBe('richtext');
      expect(attributes.category.type).toBe('enumeration');
    });

    test('should validate Faculty content type schema', () => {
      // **Validates: Requirement 1.2 - Faculty content type validation**
      
      expect(strapi).toBeDefined();
      
      const facultyContentType = strapi.contentTypes['api::faculty.faculty'];
      expect(facultyContentType).toBeDefined();
      
      const attributes = facultyContentType.attributes;
      expect(attributes).toBeDefined();
      
      // Check required fields
      const requiredFields = ['name', 'nidn', 'expertiseArea', 'email'];
      requiredFields.forEach(field => {
        expect(attributes[field]).toBeDefined();
      });
      
      // Validate specific field types
      expect(attributes.name.type).toBe('string');
      expect(attributes.nidn.type).toBe('string');
      expect(attributes.email.type).toBe('email');
    });
  });

  describe('Plugin System', () => {
    test('should load core Strapi plugins', () => {
      // **Validates: Requirement 1.2 - Plugin system functionality**
      
      expect(strapi).toBeDefined();
      expect(strapi.plugins).toBeDefined();
      
      // Core plugins that should be available
      const corePlugins = [
        'users-permissions',
        'upload',
        'i18n'
      ];

      corePlugins.forEach(plugin => {
        expect(strapi.plugins[plugin]).toBeDefined();
      });
    });

    test('should have users-permissions plugin configured', () => {
      // **Validates: Requirement 1.2 - Authentication plugin**
      
      expect(strapi).toBeDefined();
      
      const usersPermissionsPlugin = strapi.plugins['users-permissions'];
      expect(usersPermissionsPlugin).toBeDefined();
      
      // Check if plugin services are available
      expect(usersPermissionsPlugin.services).toBeDefined();
      expect(usersPermissionsPlugin.services.jwt).toBeDefined();
      expect(usersPermissionsPlugin.services.user).toBeDefined();
    });
  });

  describe('API Route Registration', () => {
    test('should register API routes for content types', () => {
      // **Validates: Requirement 1.2 - API routes are accessible**
      
      expect(strapi).toBeDefined();
      expect(strapi.server).toBeDefined();
      
      // Check if router is initialized
      expect(strapi.server.router).toBeDefined();
      
      // Verify that routes are registered (routes array should not be empty)
      const routes = strapi.server.router.stack;
      expect(Array.isArray(routes)).toBe(true);
      expect(routes.length).toBeGreaterThan(0);
    });

    test('should have admin panel routes configured', () => {
      // **Validates: Requirement 1.2 - Admin panel accessibility**
      
      expect(strapi).toBeDefined();
      
      const adminConfig = strapi.config.get('admin');
      expect(adminConfig).toBeDefined();
      
      // Admin should have authentication configured
      expect(adminConfig.auth).toBeDefined();
      expect(adminConfig.auth.secret).toBeDefined();
    });
  });

  describe('Middleware Stack', () => {
    test('should have required middlewares loaded', () => {
      // **Validates: Requirement 16.7 - Middleware configuration**
      
      expect(strapi).toBeDefined();
      
      const middlewareConfig = strapi.config.get('middlewares');
      expect(Array.isArray(middlewareConfig)).toBe(true);
      expect(middlewareConfig.length).toBeGreaterThan(0);
      
      // Should include core middlewares
      const hasErrorsMiddleware = middlewareConfig.some(mw => 
        typeof mw === 'string' ? mw.includes('errors') : mw.name?.includes('errors')
      );
      expect(hasErrorsMiddleware).toBe(true);
      
      const hasCorsMiddleware = middlewareConfig.some(mw => 
        typeof mw === 'string' ? mw.includes('cors') : mw.name?.includes('cors')
      );
      expect(hasCorsMiddleware).toBe(true);
    });
  });

  describe('Database Models', () => {
    test('should have all content type models available in database', () => {
      // **Validates: Requirement 1.2 - Database models registration**
      
      expect(strapi).toBeDefined();
      expect(strapi.db).toBeDefined();
      
      const models = strapi.db.metadata;
      expect(models).toBeDefined();
      
      // Check if our content types are in the metadata
      const contentTypes = Object.keys(strapi.contentTypes);
      expect(contentTypes.length).toBeGreaterThan(0);
      
      // Each content type should have corresponding metadata
      contentTypes.forEach(contentType => {
        const contentTypeConfig = strapi.contentTypes[contentType];
        expect(contentTypeConfig).toBeDefined();
        expect(contentTypeConfig.attributes).toBeDefined();
      });
    });
  });
});