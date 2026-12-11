
const { test, expect } = require('@playwright/test');

test('Login to Migranium', async ({ page }) => {

  // Step 1: Open Login Page
  await page.goto('https://admin.staging.migranium.com/sign-in');

  // Step 2: Enter Email
  await page.locator('#email').fill('testw3154@gmail.com');

  // Step 3: Enter Password
  await page.locator('#password').fill('Test1234@');

  // Step 4: Click Sign In
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Step 5: Verify Successful Login
  await expect(page).toHaveURL('https://admin.staging.migranium.com/');

});
