const { defineConfig } = require("cypress");

// Part B - Cypress E2E configuration
// Author: Eman Fatima Nisar | SP23-BSE-053
module.exports = defineConfig({
  e2e: {
    // Base URL for the site under test. cy.visit('/') => https://www.saucedemo.com
    baseUrl: "https://www.saucedemo.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    defaultCommandTimeout: 8000,
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
