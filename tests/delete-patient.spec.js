
const { test, expect } = require('@playwright/test');

test('Login and Delete Patient', async ({ page }) => {

  // Step 1: Login
  await page.goto('https://admin.staging.migranium.com/sign-in');

  await page.locator('#email').fill('testw3154@gmail.com');
  await page.locator('#password').fill('Test1234@');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page).toHaveURL('https://admin.staging.migranium.com/');

  // Step 2: Open Patients Page
  await page.goto('https://admin.staging.migranium.com/dashboard/patients');

  // Step 3: Search Patient
  const searchField = page.getByTestId('patients-input');

  await expect(searchField).toBeVisible();
  await searchField.fill('updated@gmail.com');

  // Step 4: Find Patient Row
  const patientRow = page.getByTestId(/^row-/).filter({
    hasText: 'updated@gmail.com'
  });

  await expect(patientRow).toBeVisible();

  // Step 5: Click Delete Button
  const deleteButton = patientRow.getByTestId(
    'patients-handle-delete-patient-button'
  );

  await deleteButton.click();

  // Step 6: Verify Confirmation Modal
  const confirmDeleteButton = page.getByTestId(
    'confirmation-modal-confirm-button'
  );

  await expect(confirmDeleteButton).toBeVisible();

  // Step 7: Confirm Delete
  await confirmDeleteButton.click();

  // Step 8: Search Deleted Patient
  await searchField.fill('');
  await searchField.fill('updated@gmail.com');

  // Step 9: Verify Patient Is Deleted
  await expect(patientRow).toHaveCount(0);

});
