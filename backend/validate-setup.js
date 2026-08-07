/**
 * Simple smoke test validation script (no dependencies required)
 * 
 * **Validates: Requirements 1.2, 16.7**
 * 
 * This script performs basic validation of:
 * 1. Environment variables configuration
 * 2. Database connection parameters
 * 3. Strapi configuration files
 * 4. Required secrets and security configuration
 */

const fs = require('fs');
const path = require('path');

// ANSI color codes for better output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = '') {
  console.log(`${color}${message}${colors.reset}`);
}

function success(message) {
  log(`✓ ${message}`, colors.green);
}

function error(message) {
  log(`✗ ${message}`, colors.red);
}

function warning(message) {
  log(`⚠ ${message}`, colors.yellow);
}

function info(message) {
  log(`ℹ ${message}`, colors.blue);
}

function header(message) {
  log(`\n${colors.bold}${message}${colors.reset}`, colors.blue);
}

// Load environment variables from .env file if it exists
function loadEnvFile() {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && valueParts.length > 0) {
        const value = valueParts.join('=').trim();
        if (value && !process.env[key]) {
          process.env[key] = value;
        }
      }
    });
    success('.env file loaded');
  } else {
    warning('.env file not found - using system environment variables');
  }
}

// Utility function to get environment variable with fallback
function env(key, defaultValue = null) {
  return process.env[key] || defaultValue;
}

function envInt(key, defaultValue = null) {
  const value = process.env[key];
  if (!value) return defaultValue;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
}

function envBool(key, defaultValue = false) {
  const value = process.env[key];
  if (!value) return defaultValue;
  return value.toLowerCase() === 'true';
}

// Validation functions
function validateDatabaseConfig() {
  header('🗄️  Database Configuration Validation');
  
  let valid = true;

  // Required database variables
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
    if (!value || value.trim() === '') {
      error(`${varName} is required but not set`);
      valid = false;
    } else {
      success(`${varName} is configured`);
    }
  });

  // Specific validations
  const client = env('DATABASE_CLIENT');
  if (client !== 'postgres') {
    error(`DATABASE_CLIENT must be 'postgres', got '${client}'`);
    valid = false;
  }

  const port = envInt('DATABASE_PORT');
  if (!port || port <= 0 || port > 65535) {
    error(`DATABASE_PORT must be a valid port number (1-65535), got '${env('DATABASE_PORT')}'`);
    valid = false;
  } else if (![5432, 5433, 5434, 5435].includes(port)) {
    warning(`DATABASE_PORT ${port} is not a common PostgreSQL port`);
  }

  // SSL configuration
  const ssl = envBool('DATABASE_SSL');
  const selfSigned = envBool('DATABASE_SSL_SELF_SIGNED');
  
  if (selfSigned && !ssl) {
    error('DATABASE_SSL_SELF_SIGNED is true but DATABASE_SSL is false');
    valid = false;
  }

  // Connection pool
  const poolMin = envInt('DATABASE_POOL_MIN', 2);
  const poolMax = envInt('DATABASE_POOL_MAX', 10);
  
  if (poolMin < 0) {
    error(`DATABASE_POOL_MIN must be >= 0, got ${poolMin}`);
    valid = false;
  }
  
  if (poolMax <= poolMin) {
    error(`DATABASE_POOL_MAX (${poolMax}) must be greater than DATABASE_POOL_MIN (${poolMin})`);
    valid = false;
  }

  return valid;
}

function validateStrapiSecrets() {
  header('🔒 Strapi Secrets Validation');
  
  let valid = true;

  const requiredSecrets = [
    'JWT_SECRET',
    'ADMIN_JWT_SECRET',
    'API_TOKEN_SALT',
    'TRANSFER_TOKEN_SALT',
    'APP_KEYS'
  ];

  requiredSecrets.forEach(secretName => {
    const value = env(secretName);
    if (!value || value.trim() === '') {
      error(`${secretName} is required but not set`);
      valid = false;
    } else if (value.length < 16) {
      error(`${secretName} should be at least 16 characters for security`);
      valid = false;
    } else {
      success(`${secretName} is configured with adequate length`);
    }
  });

  // Validate APP_KEYS format
  const appKeys = env('APP_KEYS');
  if (appKeys) {
    const keys = appKeys.split(',');
    if (keys.length < 1) {
      error('APP_KEYS should contain at least one key');
      valid = false;
    } else {
      keys.forEach((key, index) => {
        if (key.trim().length < 16) {
          error(`APP_KEYS[${index}] should be at least 16 characters`);
          valid = false;
        }
      });
      if (valid) {
        success(`APP_KEYS contains ${keys.length} valid key(s)`);
      }
    }
  }

  // Check that secrets are different
  const jwtSecret = env('JWT_SECRET');
  const adminJwtSecret = env('ADMIN_JWT_SECRET');
  
  if (jwtSecret && adminJwtSecret && jwtSecret === adminJwtSecret) {
    error('JWT_SECRET and ADMIN_JWT_SECRET should be different for security');
    valid = false;
  }

  return valid;
}

function validateServerConfig() {
  header('🌐 Server Configuration Validation');
  
  let valid = true;

  const host = env('HOST', '0.0.0.0');
  const port = envInt('PORT', 1337);
  const publicUrl = env('PUBLIC_URL');
  const frontendUrl = env('FRONTEND_URL');

  success(`HOST: ${host}`);
  
  if (port <= 0 || port > 65535) {
    error(`PORT must be between 1 and 65535, got ${port}`);
    valid = false;
  } else {
    success(`PORT: ${port}`);
  }

  if (publicUrl) {
    if (!/^https?:\/\/.+/.test(publicUrl)) {
      error(`PUBLIC_URL should start with http:// or https://, got '${publicUrl}'`);
      valid = false;
    } else {
      success(`PUBLIC_URL: ${publicUrl}`);
    }
  } else {
    warning('PUBLIC_URL not set (optional but recommended for production)');
  }

  if (frontendUrl) {
    if (!/^https?:\/\/.+/.test(frontendUrl)) {
      error(`FRONTEND_URL should start with http:// or https://, got '${frontendUrl}'`);
      valid = false;
    } else {
      success(`FRONTEND_URL: ${frontendUrl}`);
    }
  } else {
    warning('FRONTEND_URL not set (required for CORS configuration)');
  }

  return valid;
}

function validateConfigFiles() {
  header('📁 Configuration Files Validation');
  
  let valid = true;

  const requiredConfigFiles = [
    'config/database.ts',
    'config/server.ts',
    'config/middlewares.ts',
    'config/admin.ts',
    'src/index.ts'
  ];

  requiredConfigFiles.forEach(configFile => {
    const filePath = path.join(__dirname, configFile);
    if (fs.existsSync(filePath)) {
      success(`${configFile} exists`);
    } else {
      error(`${configFile} is missing`);
      valid = false;
    }
  });

  return valid;
}

function validateContentTypes() {
  header('📋 Content Types Validation');
  
  let valid = true;

  const contentTypes = [
    'src/api/article/content-types/article/schema.json',
    'src/api/faculty/content-types/faculty/schema.json',
    'src/api/student-project/content-types/student-project/schema.json',
    'src/api/facility/content-types/facility/schema.json',
    'src/api/homepage/content-types/homepage/schema.json',
    'src/api/contact-form-submission/content-types/contact-form-submission/schema.json'
  ];

  contentTypes.forEach(contentType => {
    const filePath = path.join(__dirname, contentType);
    if (fs.existsSync(filePath)) {
      success(`${path.basename(path.dirname(contentType))} content type exists`);
      
      // Validate JSON syntax
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        const schema = JSON.parse(content);
        
        if (!schema.info || !schema.info.displayName) {
          error(`${contentType} missing displayName`);
          valid = false;
        }
        
        if (!schema.attributes) {
          error(`${contentType} missing attributes`);
          valid = false;
        }
      } catch (parseError) {
        error(`${contentType} contains invalid JSON: ${parseError.message}`);
        valid = false;
      }
    } else {
      error(`${contentType} is missing`);
      valid = false;
    }
  });

  return valid;
}

function validatePackageJson() {
  header('📦 Package Configuration Validation');
  
  let valid = true;

  const packagePath = path.join(__dirname, 'package.json');
  if (!fs.existsSync(packagePath)) {
    error('package.json is missing');
    return false;
  }

  try {
    const packageContent = fs.readFileSync(packagePath, 'utf8');
    const pkg = JSON.parse(packageContent);

    // Check required dependencies
    const requiredDeps = [
      '@strapi/strapi',
      'pg'
    ];

    const devDeps = [
      'typescript',
      '@types/node',
      'jest',
      '@types/jest'
    ];

    requiredDeps.forEach(dep => {
      if (!pkg.dependencies || !pkg.dependencies[dep]) {
        error(`Required dependency '${dep}' not found in package.json`);
        valid = false;
      } else {
        success(`Dependency '${dep}' is configured`);
      }
    });

    devDeps.forEach(dep => {
      if (!pkg.devDependencies || !pkg.devDependencies[dep]) {
        warning(`Recommended dev dependency '${dep}' not found`);
      } else {
        success(`Dev dependency '${dep}' is configured`);
      }
    });

    // Check scripts
    const requiredScripts = ['dev', 'start', 'build'];
    requiredScripts.forEach(script => {
      if (!pkg.scripts || !pkg.scripts[script]) {
        error(`Required script '${script}' not found in package.json`);
        valid = false;
      } else {
        success(`Script '${script}' is configured`);
      }
    });

  } catch (parseError) {
    error(`package.json contains invalid JSON: ${parseError.message}`);
    valid = false;
  }

  return valid;
}

// Main validation runner
async function runValidation() {
  log(`${colors.bold}🔍 TRPL Website Backend - Smoke Test Validation${colors.reset}`);
  log(`${colors.bold}Validates: Requirements 1.2, 16.7${colors.reset}\n`);

  // Load environment variables
  loadEnvFile();

  const validations = [
    { name: 'Environment Variables', fn: validateDatabaseConfig },
    { name: 'Strapi Secrets', fn: validateStrapiSecrets },
    { name: 'Server Configuration', fn: validateServerConfig },
    { name: 'Configuration Files', fn: validateConfigFiles },
    { name: 'Content Types', fn: validateContentTypes },
    { name: 'Package Configuration', fn: validatePackageJson }
  ];

  let allValid = true;

  for (const validation of validations) {
    try {
      const isValid = validation.fn();
      if (!isValid) {
        allValid = false;
      }
    } catch (err) {
      error(`Validation '${validation.name}' failed with error: ${err.message}`);
      allValid = false;
    }
  }

  header('📊 Validation Summary');
  
  if (allValid) {
    success('All validations passed! ✨');
    success('The Strapi backend appears to be configured correctly.');
    info('Next steps:');
    info('  1. Start PostgreSQL database');
    info('  2. Run `npm install` to install dependencies');
    info('  3. Run `npm run dev` to start Strapi');
    info('  4. Run `npm run test:smoke` for full smoke tests');
    process.exit(0);
  } else {
    error('Some validations failed. ❌');
    error('Please fix the issues above before starting Strapi.');
    info('Check the .env.example file for required environment variables.');
    process.exit(1);
  }
}

// Run the validation
if (require.main === module) {
  runValidation().catch(err => {
    error(`Validation failed: ${err.message}`);
    process.exit(1);
  });
}

module.exports = {
  runValidation,
  validateDatabaseConfig,
  validateStrapiSecrets,
  validateServerConfig,
  validateConfigFiles,
  validateContentTypes,
  validatePackageJson
};