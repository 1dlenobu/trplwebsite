/**
 * Jest configuration for Strapi backend smoke tests
 */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: '.',
  testMatch: [
    '<rootDir>/tests/**/*.test.(js|ts)',
    '<rootDir>/src/**/*.test.(js|ts)',
  ],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,js}',
    '!src/**/*.d.ts',
    '!src/**/*.test.{ts,js}',
  ],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  testTimeout: 30000, // 30 seconds for smoke tests
  verbose: true,
  forceExit: true,
  detectOpenHandles: true,
  // Prevent Jest from running tests in parallel to avoid database conflicts
  maxWorkers: 1,
};