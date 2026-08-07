import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    // Use jsdom to simulate browser environment for React components
    environment: "jsdom",
    // Auto-import vitest globals (describe, it, expect, etc.)
    globals: true,
    // Setup file to extend matchers (e.g. @testing-library/jest-dom)
    setupFiles: ["./vitest.setup.ts"],
    // Include test files in src/ and app/ directories
    include: ["**/*.{test,spec}.{ts,tsx}"],
    // Exclude build output and dependencies
    exclude: ["node_modules", ".next", "playwright"],
    // Coverage configuration
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"],
      exclude: ["**/*.test.{ts,tsx}", "**/*.spec.{ts,tsx}", "app/layout.tsx", "app/globals.css"],
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "."),
    },
  },
});
