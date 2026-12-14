const { expect } = require('@playwright/test');

// Logs in with the email and password from .env
async function login(page) {
  await page.goto('/sign-in');
  await page.locator('#email').fill(process.env.USER_EMAIL);
  await page.locator('#password').fill(process.env.USER_PASSWORD);
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Check 1: the URL is the dashboard
  await expect(page).toHaveURL('/');

  // Check 2: the "Dashboard" text is visible on the page
  await expect(page.getByText('Dashboard', { exact: true }).first()).toBeVisible();
}

module.exports = { login };