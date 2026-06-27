const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  globalSetup: './global-setup.js',
  testDir: './tests',
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: 'https://dev-usservice.ilookabout.com',
    applicationID: 19,
    sessionID: 'b7ee3ea9-83a1-47dd-a8bc-33ee9e28de39',
    apiEndPoint: 'api/',
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
  },
});
