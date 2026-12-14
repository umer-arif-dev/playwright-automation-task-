const { test } = require('@playwright/test');
const { login } = require('./helpers/loginHelper');

test('Login to Migranium', async ({ page }) => {
  await login(page);
});