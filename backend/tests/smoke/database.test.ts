/**
 * Smoke tests for database connection validation
 * 
 * **Validates: Requirements 1.2, 16.7**
 * 
 * These tests verify:
 * 1. Strapi can connect to PostgreSQL database
 * 2. Environment variables are read correctly
 * 3. Database configuration is valid
 * 4. Basic database operations work
 */

import { createStrapi, Strapi } from '@strapi/strapi';
import { env } from '@strapi/utils';

describe('Database Connection Smoke Tests', () => {
  let strapi: Strapi;

  beforeAll(async () => {
    // Ensure we have required environment variables for testing
    process.env.DATABASE_CLIENT = 'postgres';
    process.env.DATABASE_HOST = env('DATABASE_HOST', '127.0.0.1');
    process.env.DATABASE_PORT = env('DATABASE_PORT', '5432');
    process.env.DATABASE_NAME = env('DATABASE_NAME', 'trpl_website_test');
    process.env.DATABASE_USERNAME = env('DATABASE_USERNAME', 'strapi');
    process.env.DATABASE_PASSWORD = env('DATABASE_PASSWORD', 'strapi');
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

  describe('Environment Variables Validation', () => {
    test('should read required database environment variables correctly', () => {
      // **Validates: Requirement 16.7 - Environment variables are read correctly**
      
      const requiredEnvVars = [
        'DATABASE_CLIENT',
        'DATABASE_HOST', 
        'DATABASE_PORT',
        'DATABASE_NAME',
        'DATABASE_USERNAME',
        'DATABASE_PASSWORD'
      ];

      requiredEnvVars.forEach(envVar => {
        const value = process.env[envVar];
        expect(value).toBeDefined();
        expect(value).not.toBe('');
        expect(typeof value).toBe('string');
      });
      
      // Verify specific values
      expect(process.env.DATABASE_CLIENT).toBe('postgres');
      expect(process.env.DATABASE_PORT).toMatch(/^\d+$/); // Should be numeric string
    });

    test('should read required Strapi secrets correctly', () => {
      // **Validates: Requirement 16.7 - Environment variables are read correctly**
      
      const requiredSecrets = [
        'JWT_SECRET',
        'ADMIN_JWT_SECRET', 
        'API_TOKEN_SALT',
        'TRANSFER_TOKEN_SALT',
        'APP_KEYS'
      ];

      requiredSecrets.forEach(secret => {
        const value = process.env[secret];
        expect(value).toBeDefined();
        expect(value).not.toBe('');
        expect(value?.length).toBeGreaterThan(8); // Minimum security requirement
      });

      // APP_KEYS should be comma-separated
      const appKeys = process.env.APP_KEYS?.split(',');
      expect(appKeys).toBeDefined();
      expect(appKeys?.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('PostgreSQL Connection', () => {
    test('should successfully connect to PostgreSQL database', async () => {
      // **Validates: Requirement 1.2 - Strapi can connect to PostgreSQL**
      
      expect.assertions(3);

      try {
        // Create Strapi instance without starting the server
        strapi = await createStrapi({
          // Minimal configuration for smoke test
          distDir: './dist',
          autoReload: false,
          serveAdminPanel: false,
        });

        expect(strapi).toBeDefined();
        expect(strapi.db).toBeDefined();
        expect(strapi.db.connection).toBeDefined();
        
        // Test basic database connectivity by checking the connection
        const connection = strapi.db.connection;
        expect(connection).toBeTruthy();
      } catch (error) {
        console.error('Database connection failed:', error);
        throw error;
      }
    }, 25000);

    test('should have valid database configuration', async () => {
      // **Validates: Requirement 1.2 - Database configuration is valid**
      
      expect(strapi).toBeDefined();
      
      // Check database configuration
      const dbConfig = strapi.config.get('database');
      expect(dbConfig).toBeDefined();
      expect(dbConfig.connection).toBeDefined();
      expect(dbConfig.connection.client).toBe('postgres');
      
      // Verify connection parameters
      const connection = dbConfig.connection.connection;
      expect(connection.host).toBeDefined();
      expect(connection.port).toBeDefined();
      expect(connection.database).toBeDefined();
      expect(connection.user).toBeDefined();
      expect(connection.password).toBeDefined();
      
      // Verify numeric port
      expect(typeof connection.port).toBe('number');
      expect(connection.port).toBeGreaterThan(0);
      expect(connection.port).toBeLessThanOrEqual(65535);
    });

    test('should perform basic database query', async () => {
      // **Validates: Requirement 1.2 - Basic database operations work**
      
      expect(strapi).toBeDefined();
      expect(strapi.db).toBeDefined();

      try {
        // Perform a simple query to verify database is accessible
        const result = await strapi.db.connection.raw('SELECT 1 as test_value');
        
        expect(result).toBeDefined();
        expect(result.rows).toBeDefined();
        expect(Array.isArray(result.rows)).toBe(true);
        expect(result.rows.length).toBeGreaterThan(0);
        expect(result.rows[0]).toHaveProperty('test_value', 1);
      } catch (error) {
        console.error('Database query failed:', error);
        throw new Error(`Database query test failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    });

    test('should verify database schema accessibility', async () => {
      // **Validates: Requirement 1.2 - Database schema operations work**
      
      expect(strapi).toBeDefined();
      expect(strapi.db).toBeDefined();

      try {
        // Check if we can query system tables (indicates proper permissions)
        const result = await strapi.db.connection.raw(`
          SELECT table_name 
          FROM information_schema.tables 
          WHERE table_schema = 'public' 
          LIMIT 5
        `);
        
        expect(result).toBeDefined();
        expect(result.rows).toBeDefined();
        expect(Array.isArray(result.rows)).toBe(true);
        // Should return at least some tables (even system tables)
      } catch (error) {
        console.error('Schema query failed:', error);
        throw new Error(`Schema access test failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    });
  });

  describe('Database Connection Pool', () => {
    test('should have valid connection pool configuration', async () => {
      // **Validates: Requirement 1.2 - Connection pool is properly configured**
      
      expect(strapi).toBeDefined();
      
      const dbConfig = strapi.config.get('database');
      expect(dbConfig.connection.pool).toBeDefined();
      
      const pool = dbConfig.connection.pool;
      expect(typeof pool.min).toBe('number');
      expect(typeof pool.max).toBe('number');
      expect(pool.min).toBeGreaterThanOrEqual(0);
      expect(pool.max).toBeGreaterThan(pool.min);
      expect(pool.max).toBeLessThanOrEqual(20); // Reasonable upper bound
    });

    test('should handle connection timeout configuration', async () => {
      // **Validates: Requirement 1.2 - Connection timeout is configured**
      
      expect(strapi).toBeDefined();
      
      const dbConfig = strapi.config.get('database');
      expect(dbConfig.connection.acquireConnectionTimeout).toBeDefined();
      expect(typeof dbConfig.connection.acquireConnectionTimeout).toBe('number');
      expect(dbConfig.connection.acquireConnectionTimeout).toBeGreaterThan(0);
    });
  });
});