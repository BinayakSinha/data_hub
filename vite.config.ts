/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  test: {
    // 1. Root Coverage Configuration (For SonarQube)
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'], // lcov is REQUIRED for SonarQube
      exclude: ['src/**/*.stories.tsx', 'src/main.tsx', 'src/theme/**', 'src/setupTests.ts', '.storybook/**']
    },
    
    // 2. Multi-Project Testing Architecture
    projects: [
      // --- PROJECT A: Standard Unit Tests (React Testing Library) ---
      {
        test: {
          name: 'unit', // <-- Moved inside the 'test' object!
          environment: 'jsdom',
          globals: true,
          setupFiles: ['./src/setupTests.ts'],
          include: ['src/**/*.test.{ts,tsx}'], // Only run .test files here
        }
      },

      // --- PROJECT B: Storybook Browser Tests (Your Original Setup) ---
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook')
          })
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }]
          }
        }
      }
    ]
  }
});