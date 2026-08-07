/**
 * Environment validation smoke tests
 * 
 * **Validates: Requirements 16.7**
 * 
 * These tests verify:
 * 1. Required environment variables are present and valid
 * 2. Configuration values are in expected format
 * 3. Secrets meet minimum security requirements
 * 4. Database connection parameters are valid
 */

import { env } from '@strapi/utils';

describe('Environment Configuration Smoke Tests', () => {
  describe('Required Environment Variables', () => {
    test('should have all required database environment variables', () => {
      // **Validates: Requirement 16.7 - Database environment variables**
      
      const requiredDbVars = [
        'DATABASE_CLIENT',
        'DATABASE_HOST',
        'DATABASE_PORT', 
        'DATABASE_NAME',
        'DATABASE_USERNAME',
        'DATABASE_PASSWORD'
      ];

      requiredDbVars.forEach(varName => {
        const value = env(varName);
        expect(value).toBeDefined();
        expect(value).not.toBe('');
        expect(typeof value).toBe('string');
      });
    });

    test('should have all required Strapi secrets', () => {
      // **Validates: Requirement 16.7 - Strapi secrets configuration**
      
      const requiredSecrets = [
        'JWT_SECRET',
        'ADMIN_JWT_SECRET',
        'API_TOKEN_SALT', 
        'TRANSFER_TOKEN_SALT',
        'APP_KEYS'
      ];

      requiredSecrets.forEach(secretName => {
        const value = env(secretName);
        expect(value).toBeDefined();
        expect(value).not.toBe('');
        expect(typeof value).toBe('string');
        
        // Security requirement: secrets should be at least 16 characters
        expect(value.length).toBeGreaterThanOrEqual(16);
      });
    });

    test('should have valid server configuration', () => {
      // **Validates: Requirement 16.7 - Server configuration**
      
      const host = env('HOST', '0.0.0.0');
      const port = env.int('PORT', 1337);
      const publicUrl = env('PUBLIC_URL');
      const frontendUrl = env('FRONTEND_URL');

      expect(host).toBeDefined();
      expect(typeof host).toBe('string');
      
      expect(port).toBeDefined();
      expect(typeof port).toBe('number');
      expect(port).toBeGreaterThan(0);
      expect(port).toBeLessThanOrEqual(65535);
      
      if (publicUrl) {
        expect(typeof publicUrl).toBe('string');
        expect(publicUrl).toMatch(/^https?:\/\/.+/);
      }
      
      if (frontendUrl) {
        expect(typeof frontendUrl).toBe('string');
        expect(frontendUrl).toMatch(/^https?:\/\/.+/);
      }
    });
  });

  describe('Database Configuration Validation', () => {
    test('should have valid PostgreSQL configuration', () => {
      // **Validates: Requirement 16.7 - PostgreSQL configuration**
      
      const client = env('DATABASE_CLIENT');
      const host = env('DATABASE_HOST');
      const port = env.int('DATABASE_PORT');
      const database = env('DATABASE_NAME');
      const username = env('DATABASE_USERNAME');
      const password = env('DATABASE_PASSWORD');

      expect(client).toBe('postgres');
      
      expect(host).toBeDefined();
      expect(host).not.toBe('');
      
      expect(port).toBeDefined();
      expect(typeof port).toBe('number');
      expect(port).toBeGreaterThan(0);
      expect(port).toBeLessThanOrEqual(65535);
      // Common PostgreSQL ports
      expect([5432, 5433, 5434, 5435]).toContain(port);
      
      expect(database).toBeDefined();
      expect(database).not.toBe('');
      expect(database.length).toBeGreaterThan(0);
      
      expect(username).toBeDefined();
      expect(username).not.toBe('');
      
      expect(password).toBeDefined();
      expect(password).not.toBe('');
      // Password should have minimum length
      expect(password.length).toBeGreaterThanOrEqual(4);
    });

    test('should have valid SSL configuration', () => {
      // **Validates: Requirement 16.7 - SSL configuration**
      
      const ssl = env.bool('DATABASE_SSL', false);
      const selfSigned = env.bool('DATABASE_SSL_SELF_SIGNED', false);

      expect(typeof ssl).toBe('boolean');
      expect(typeof selfSigned).toBe('boolean');
      
      // If self-signed is true, SSL should also be true
      if (selfSigned) {
        expect(ssl).toBe(true);
      }
    });

    test('should have valid connection pool configuration', () => {
      // **Validates: Requirement 16.7 - Connection pool configuration**
      
      const poolMin = env.int('DATABASE_POOL_MIN', 2);
      const poolMax = env.int('DATABASE_POOL_MAX', 10);
      const connectionTimeout = env.int('DATABASE_CONNECTION_TIMEOUT', 60000);

      expect(typeof poolMin).toBe('number');
      expect(typeof poolMax).toBe('number');
      expect(typeof connectionTimeout).toBe('number');
      
      expect(poolMin).toBeGreaterThanOrEqual(0);
      expect(poolMax).toBeGreaterThan(poolMin);
      expect(poolMax).toBeLessThanOrEqual(50); // Reasonable upper limit
      
      expect(connectionTimeout).toBeGreaterThan(0);
      expect(connectionTimeout).toBeLessThanOrEqual(300000); // 5 minutes max
    });
  });

  describe('Security Configuration Validation', () => {
    test('should have properly formatted APP_KEYS', () => {
      // **Validates: Requirement 16.7 - APP_KEYS format validation**
      
      const appKeys = env('APP_KEYS');
      expect(appKeys).toBeDefined();
      expect(appKeys).not.toBe('');
      
      const keys = appKeys.split(',');
      expect(keys.length).toBeGreaterThanOrEqual(1);
      
      keys.forEach(key => {
        expect(key.trim()).not.toBe('');
        expect(key.trim().length).toBeGreaterThanOrEqual(16);
      });
    });

    test('should validate JWT configuration', () => {
      // **Validates: Requirement 16.7 - JWT configuration**
      
      const jwtSecret = env('JWT_SECRET');
      const adminJwtSecret = env('ADMIN_JWT_SECRET');
      const jwtExpiresIn = env('JWT_EXPIRES_IN', '30d');

      expect(jwtSecret).toBeDefined();
      expect(jwtSecret.length).toBeGreaterThanOrEqual(32);
      
      expect(adminJwtSecret).toBeDefined();
      expect(adminJwtSecret.length).toBeGreaterThanOrEqual(32);
      
      // JWT secrets should be different for security
      expect(jwtSecret).not.toBe(adminJwtSecret);
      
      expect(jwtExpiresIn).toBeDefined();
      expect(jwtExpiresIn).toMatch(/^\d+[dhm]$/); // Format: 30d, 24h, 60m
    });

    test('should validate token salts', () => {
      // **Validates: Requirement 16.7 - Token salts validation**
      
      const apiTokenSalt = env('API_TOKEN_SALT');
      const transferTokenSalt = env('TRANSFER_TOKEN_SALT');

      expect(apiTokenSalt).toBeDefined();
      expect(apiTokenSalt.length).toBeGreaterThanOrEqual(32);
      
      expect(transferTokenSalt).toBeDefined();
      expect(transferTokenSalt.length).toBeGreaterThanOrEqual(32);
      
      // Salts should be different
      expect(apiTokenSalt).not.toBe(transferTokenSalt);
    });
  });

  describe('Optional Configuration Validation', () => {
    test('should validate upload configuration if present', () => {
      // **Validates: Requirement 16.7 - Upload configuration**
      
      const uploadProvider = env('UPLOAD_PROVIDER', 'local');
      expect(['local', 'aws-s3']).toContain(uploadProvider);
      
      if (uploadProvider === 'aws-s3') {
        const awsAccessKey = env('AWS_ACCESS_KEY_ID');
        const awsSecretKey = env('AWS_SECRET_ACCESS_KEY');
        const awsRegion = env('AWS_REGION');
        const awsBucket = env('AWS_BUCKET_NAME');

        expect(awsAccessKey).toBeDefined();
        expect(awsSecretKey).toBeDefined();
        expect(awsRegion).toBeDefined();
        expect(awsBucket).toBeDefined();
      }
    });

    test('should validate feature flags', () => {
      // **Validates: Requirement 16.7 - Feature flags configuration**
      
      const npsFlag = env.bool('FLAG_NPS', false);
      const promoteEeFlag = env.bool('FLAG_PROMOTE_EE', false);
      const webhooksPopulate = env.bool('WEBHOOKS_POPULATE_RELATIONS', false);

      expect(typeof npsFlag).toBe('boolean');
      expect(typeof promoteEeFlag).toBe('boolean');
      expect(typeof webhooksPopulate).toBe('boolean');
    });
  });

  describe('Environment Consistency', () => {
    test('should have consistent NODE_ENV setting', () => {
      // **Validates: Requirement 16.7 - Environment consistency**
      
      const nodeEnv = process.env.NODE_ENV;
      expect(nodeEnv).toBeDefined();
      expect(['development', 'test', 'production', 'staging']).toContain(nodeEnv);
    });

    test('should not have conflicting configuration', () => {
      // **Validates: Requirement 16.7 - Configuration consistency**
      
      const nodeEnv = process.env.NODE_ENV;
      const databaseSSL = env.bool('DATABASE_SSL', false);
      
      // In production, SSL should typically be enabled
      if (nodeEnv === 'production') {
        // This is a recommendation, not a hard requirement
        // SSL might be handled by proxy/load balancer
        expect(typeof databaseSSL).toBe('boolean');
      }
      
      // In test environment, we should allow non-SSL connections
      if (nodeEnv === 'test') {
        // No specific SSL requirement for test environment
        expect(typeof databaseSSL).toBe('boolean');
      }
    });
  });
});