# TRPL Website Backend - Smoke Tests Implementation

## Overview

Task 1.4 has been completed: **"Tulis smoke test untuk validasi koneksi database dan startup Strapi"**

This implementation provides comprehensive smoke tests to validate:
- ✅ Strapi can connect to PostgreSQL database  
- ✅ Environment variables are read correctly
- ✅ Basic startup functionality works

**Validates Requirements**: 1.2, 16.7

## Implementation Components

### 1. Jest Test Framework Setup

**File**: `jest.config.js`
- Configured for TypeScript support with ts-jest
- 30-second timeout for Strapi startup tests
- Single worker to prevent database conflicts
- Proper test file discovery patterns

**File**: `tests/setup.ts`
- Global test environment configuration
- Console output filtering for cleaner test results
- Test-specific environment variables

### 2. Comprehensive Test Suites

#### A. Environment Validation Tests (`tests/smoke/environment.test.ts`)
**Purpose**: Validate environment variable configuration without Strapi startup
**Coverage**:
- Required database environment variables presence and format
- Strapi secrets validation (length, uniqueness)
- Server configuration validation  
- SSL and connection pool settings
- Security requirements compliance

#### B. Database Connection Tests (`tests/smoke/database.test.ts`)
**Purpose**: Validate PostgreSQL database connectivity
**Coverage**:
- Strapi instance creation with database connection
- Database configuration validation
- Basic SQL query execution
- Connection pool configuration
- Schema accessibility verification

#### C. Strapi Startup Tests (`tests/smoke/startup.test.ts`)
**Purpose**: Validate complete Strapi application initialization
**Coverage**:
- Application bootstrap process
- Configuration loading verification
- Content types registration
- Plugin system initialization
- API route registration
- Middleware stack validation

### 3. Standalone Validation Script

**File**: `validate-setup.js`
**Purpose**: Quick validation without dependencies installation
**Features**:
- No external dependencies required (pure Node.js)
- Colorized console output for better readability
- .env file loading and validation
- Configuration file existence checks
- Content type schema validation
- Package.json dependency verification

## Usage Instructions

### Quick Validation (No Dependencies)
```bash
# Run standalone validation script
npm run validate
# or
node validate-setup.js
```

### Full Test Suite (Requires Dependencies)
```bash
# Install dependencies first
npm install

# Run all smoke tests
npm run test:smoke

# Run individual test suites
npm run test:env      # Environment validation only
npm run test:db       # Database connection only  
npm run test:startup  # Strapi startup only
```

## Environment Setup

### Required Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Database Configuration
DATABASE_CLIENT=postgres
DATABASE_HOST=127.0.0.1
DATABASE_PORT=5432
DATABASE_NAME=trpl_website
DATABASE_USERNAME=your_username
DATABASE_PASSWORD=your_password

# Strapi Secrets (generate secure values)
JWT_SECRET=your-32-char-jwt-secret
ADMIN_JWT_SECRET=your-32-char-admin-jwt-secret
API_TOKEN_SALT=your-32-char-api-token-salt
TRANSFER_TOKEN_SALT=your-32-char-transfer-token-salt
APP_KEYS=app-key-1,app-key-2

# Server Configuration  
HOST=0.0.0.0
PORT=1337
PUBLIC_URL=http://localhost:1337
FRONTEND_URL=http://localhost:3000
```

### Test Environment

For testing, use `.env.test` (already provided):
```bash
cp .env.test .env
```

## Test Validation Scenarios

### ✅ Successful Validation Indicates:

1. **Database Configuration**
   - PostgreSQL connection parameters are valid
   - Connection pool settings are appropriate
   - SSL configuration is consistent

2. **Security Configuration**
   - All required secrets are present and meet length requirements
   - JWT secrets are different for security
   - APP_KEYS are properly formatted

3. **Application Structure**
   - All required configuration files exist
   - Content type schemas are valid JSON
   - Package dependencies are configured
   - Required npm scripts are present

4. **Strapi Initialization**
   - Application can bootstrap without errors
   - Database connection is established
   - Content types are registered correctly
   - Plugins load successfully

### ❌ Validation Failures May Indicate:

- Missing or invalid environment variables
- Database connection issues
- Configuration file problems
- Missing dependencies
- Strapi setup errors

## Integration with Development Workflow

### Pre-Commit Validation
```bash
# Add to your development workflow
npm run validate && npm run test:smoke
```

### CI/CD Integration
```yaml
# GitHub Actions example
- name: Run Smoke Tests
  run: |
    cd backend
    cp .env.test .env
    npm ci
    npm run validate
    npm run test:smoke
```

## Requirements Traceability

### Requirement 1.2: PostgreSQL Database Backend
**Validated by**:
- `database.test.ts` - PostgreSQL connection establishment
- `database.test.ts` - Database configuration validation
- `database.test.ts` - Basic query execution
- `startup.test.ts` - Database integration during startup

### Requirement 16.7: Environment Variables Configuration  
**Validated by**:
- `environment.test.ts` - All environment variable validation
- `validate-setup.js` - Configuration file validation
- `database.test.ts` - Environment variable loading during connection
- `startup.test.ts` - Configuration loading during startup

## File Structure

```
backend/
├── tests/
│   ├── setup.ts                    # Jest global setup
│   ├── smoke/
│   │   ├── environment.test.ts     # Environment validation
│   │   ├── database.test.ts        # Database connection tests
│   │   └── startup.test.ts         # Application startup tests
│   └── README.md                   # Test documentation
├── validate-setup.js               # Standalone validation script
├── jest.config.js                  # Jest configuration
├── .env.test                       # Test environment variables
└── SMOKE_TESTS.md                  # This documentation
```

## Next Steps

With smoke tests implemented, you can:

1. **Start PostgreSQL database** locally or in Docker
2. **Install dependencies** with `npm install`
3. **Run validation** with `npm run validate`
4. **Execute smoke tests** with `npm run test:smoke`
5. **Start Strapi** with `npm run dev` if tests pass

The smoke tests ensure that your Strapi backend is properly configured before attempting to run the full application, saving development time and catching configuration issues early.

## Security Notes

- The `.env.test` file contains example values for testing only
- Never commit real credentials to version control
- Generate strong, unique secrets for production use
- Use different secrets for each environment (dev/staging/production)