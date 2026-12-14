

const { test, expect } = require('@playwright/test');
const { login } = require('./helpers/loginHelper');

test('Create and Delete Patient', async ({ page }) => {

  // Step 1: Login (from helper)
  await login(page);

  // Step 2: Open Patients Page
  await page.goto('/dashboard/patients');

  // Step 3: Create the patient this test will delete
  await page.getByTestId('patients-on-confirm-button').click();

  await page.getByTestId('patients-first-name-input').fill('qanita');
  await page.getByTestId('patients-last-name-input').fill('ai');
  await page.getByTestId('patients-email-input').fill('qanita@gmail.com');

  await page.getByTestId('patients-saving-button').click();

  // Step 4: Click Done
  const doneButton = page.getByTestId('patients-handle-done-button');
  await expect(doneButton).toBeVisible();
  await doneButton.click();

  // Step 5: Search the new patient
  const searchField = page.getByTestId('patients-input');
  await expect(searchField).toBeVisible();
  await searchField.fill('qanita@gmail.com');

  // Step 6: Find Patient Row
  const patientRow = page.getByTestId(/^row-/).filter({
    hasText: 'qanita@gmail.com'
  });
  await expect(patientRow).toBeVisible();

  // Step 7: Click Delete Button
  await patientRow.getByTestId('patients-handle-delete-patient-button').click();

  // Step 8: Confirm Delete
  const confirmDeleteButton = page.getByTestId('confirmation-modal-confirm-button');
  await expect(confirmDeleteButton).toBeVisible();
  await confirmDeleteButton.click();

  // Step 9: Verify Patient Is Deleted
  await searchField.fill('');
  await searchField.fill('qanita@gmail.com');
  await expect(patientRow).toHaveCount(0);

});