# TRPL Website Backend - Smoke Tests

## Overview

This directory contains smoke tests for the TRPL Website Strapi backend. These tests validate that the core infrastructure and configuration are working correctly.

## Test Types

### 1. Environment Tests (`smoke/environment.test.ts`)
- **Purpose**: Validate environment variable configuration
- **Coverage**: Database config, secrets, server settings, security parameters
- **Requirements**: 16.7

### 2. Database Tests (`smoke/database.test.ts`)
- **Purpose**: Validate PostgreSQL database connection and operations
- **Coverage**: Connection establishment, basic queries, connection pool, schema access
- **Requirements**: 1.2, 16.7

### 3. Startup Tests (`smoke/startup.test.ts`)
- **Purpose**: Validate Strapi application initialization
- **Coverage**: Application bootstrap, content types, plugins, API routes, middlewares
- **Requirements**: 1.2, 16.7

## Prerequisites

Before running the tests, ensure you have:

1. **PostgreSQL Database**: A running PostgreSQL instance
2. **Environment Variables**: Copy `.env.example` to `.env` and fill in the values:
   ```bash
   cp .env.example .env
   ```

3. **Required Environment Variables**:
   ```env
   DATABASE_CLIENT=postgres
   DATABASE_HOST=127.0.0.1
   DATABASE_PORT=5432
   DATABASE_NAME=trpl_website_test
   DATABASE_USERNAME=your_username
   DATABASE_PASSWORD=your_password
   JWT_SECRET=your-32-char-secret-here
   ADMIN_JWT_SECRET=your-32-char-admin-secret-here
   API_TOKEN_SALT=your-32-char-token-salt
   TRANSFER_TOKEN_SALT=your-32-char-transfer-salt
   APP_KEYS=app-key-1,app-key-2
   ```

## Running Tests

### Run All Smoke Tests
```bash
npm run test:smoke
```

### Run Individual Test Suites

**Environment validation only:**
```bash
npm run test:env
```

**Database connection only:**
```bash
npm run test:db
```

**Strapi startup only:**
```bash
npm run test:startup
```

**Run all tests:**
```bash
npm test
```

## Test Configuration

- **Test Environment**: `NODE_ENV=test`
- **Test Database**: Uses same PostgreSQL setup as development (ensure test database exists)
- **Timeout**: 30 seconds per test (for startup tests that need to initialize Strapi)
- **Parallel Execution**: Disabled (`maxWorkers: 1`) to prevent database conflicts

## Expected Results

### ✅ Passing Tests Indicate:
- PostgreSQL database is accessible and properly configured
- Environment variables are set correctly and meet security requirements
- Strapi application can initialize without errors
- All content types are registered correctly
- Core plugins and middlewares are loaded
- API routes are accessible

### ❌ Failing Tests May Indicate:
- Database connection issues (wrong credentials, server not running)
- Missing or invalid environment variables
- Strapi configuration errors
- Missing dependencies or plugins
- Database permission issues

## Troubleshooting

### Database Connection Errors
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution**: Ensure PostgreSQL is running and connection details are correct.

### Environment Variable Errors  
```
Error: JWT_SECRET is required
```
**Solution**: Check `.env` file exists and contains all required variables.

### Permission Errors
```
Error: permission denied for relation
```
**Solution**: Ensure database user has proper permissions on the test database.

### Timeout Errors
```
Timeout - Async operation did not complete within 30000ms
```
**Solution**: Check if database is responsive, or increase timeout in `jest.config.js`.

## Integration with CI/CD

These smoke tests are designed to run in CI/CD pipelines:

```yaml
# GitHub Actions example
- name: Run Smoke Tests
  run: |
    cd backend
    npm ci
    npm run test:smoke
```

**Environment Variables in CI**: Set the same environment variables as secrets in your CI/CD system.

## Test Structure

```
tests/
├── setup.ts              # Jest configuration and global setup
├── smoke/                 # Smoke test suites
│   ├── environment.test.ts # Environment validation
│   ├── database.test.ts   # Database connection tests
│   └── startup.test.ts    # Application startup tests
└── README.md             # This documentation
```

## Validation Requirements

The smoke tests validate the following requirements:

- **Requirement 1.2**: THE Content_Management_System SHALL use PostgreSQL as the database backend
- **Requirement 16.7**: THE Content_Management_System SHALL use environment variables for sensitive configuration

Each test case is tagged with the specific requirement it validates for traceability.