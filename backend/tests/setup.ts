/**
 * Jest setup file for Strapi smoke tests
 * Configures test environment and globals before all tests run
 */

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.DATABASE_CLIENT = 'postgres';

// Override console to reduce noise in tests
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;

beforeAll(() => {
  // Suppress non-critical console output during tests
  console.error = (...args: any[]) => {
    // Only show actual errors, not warnings about missing migrations, etc.
    const message = args[0];
    if (typeof message === 'string' && (
      message.includes('DeprecationWarning') ||
      message.includes('Warning:') ||
      message.includes('[deprecated]')
    )) {
      return;
    }
    originalConsoleError(...args);
  };

  console.warn = (...args: any[]) => {
    const message = args[0];
    if (typeof message === 'string' && (
      message.includes('DeprecationWarning') ||
      message.includes('[deprecated]')
    )) {
      return;
    }
    originalConsoleWarn(...args);
  };
});

afterAll(() => {
  // Restore original console functions
  console.error = originalConsoleError;
  console.warn = originalConsoleWarn;
});