
const { test, expect } = require('@playwright/test');
const { login } = require('./helpers/loginHelper');

test('Create Patient', async ({ page }) => {

  // The email used in this test (written once, used everywhere)
  const email = 'automates@gmail.com';

  // Step 1: Login (from helper)
  await login(page);

  // Step 2: Open Patients Page
  await page.goto('/dashboard/patients');

  // Step 3: Create Patient
  await page.getByTestId('patients-on-confirm-button').click();

  await page.getByTestId('patients-first-name-input').fill('automate');
  await page.getByTestId('patients-last-name-input').fill('test');
  await page.getByTestId('patients-email-input').fill(email);

  await page.getByTestId('patients-saving-button').click();

  // Step 4: Click Done
  const doneButton = page.getByTestId('patients-handle-done-button');
  await expect(doneButton).toBeVisible();
  await doneButton.click();

  // Step 5: Search and Verify the new patient
  const searchField = page.getByTestId('patients-input');
  await expect(searchField).toBeVisible();
  await searchField.fill(email);

  const patientRow = page.getByTestId(/^row-/).filter({ hasText: email });
  await expect(patientRow).toBeVisible();

  // Step 6: Delete the patient
  await patientRow.getByTestId('patients-handle-delete-patient-button').click();

  const confirmDeleteButton = page.getByTestId('confirmation-modal-confirm-button');
  await expect(confirmDeleteButton).toBeVisible();
  await confirmDeleteButton.click();

  // Step 7: Search again and verify the patient is deleted
  await searchField.fill('');
  await searchField.fill(email);
  await expect(patientRow).toHaveCount(0);

});