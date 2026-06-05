import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: process.env.FRONT_BASE_URL ?? 'https://front.serverest.dev',
    specPattern: ['cypress/e2e/**/*.cy.ts', 'cypress/api/**/*.cy.ts'],
    supportFile: 'cypress/support/e2e.ts',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 15_000,
    requestTimeout: 15_000,
    setupNodeEvents(_on, config) {
      if (process.env.IGNORE_SSL_ERRORS !== 'false') {
        process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
      }
      return config;
    },
  },
  env: {
    apiUrl: process.env.API_BASE_URL ?? 'https://serverest.dev',
  },
});
