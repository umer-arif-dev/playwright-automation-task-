

const { test, expect } = require('@playwright/test');
const { login } = require('./helpers/loginHelper');

test('Create and Update Patient', async ({ page }) => {

  // Test data (written once, used everywhere)
  const email = 'playwright@gmail.com';
  const updatedEmail = 'patientupdated@gmail.com';
  const updatedFirstName = 'patient';
  const updatedLastName = 'isupdated';

  // Step 1: Login (from helper)
  await login(page);

  // Step 2: Open Patients Page
  await page.goto('/dashboard/patients');

  // Step 3: Create the patient this test will update
  await page.getByTestId('patients-on-confirm-button').click();

  await page.getByTestId('patients-first-name-input').fill('playwright');
  await page.getByTestId('patients-last-name-input').fill('migranium');
  await page.getByTestId('patients-email-input').fill(email);

  await page.getByTestId('patients-saving-button').click();

  // Step 4: Click Done
  const doneButton = page.getByTestId('patients-handle-done-button');
  await expect(doneButton).toBeVisible();
  await doneButton.click();

  // Step 5: Search the patient and click Edit
  const searchField = page.getByTestId('patients-input');
  await expect(searchField).toBeVisible();
  await searchField.fill(email);

  const patientRow = page.getByTestId(/^row-/).filter({ hasText: email });
  await expect(patientRow).toBeVisible();
  await patientRow.getByTestId('patients-handle-edit-patient-button').click();

  // Step 6: Update Patient Details
  await page.getByTestId('patients-first-name-input').fill(updatedFirstName);
  await page.getByTestId('patients-last-name-input').fill(updatedLastName);
  await page.getByTestId('patients-email-input').fill(updatedEmail);

  await page.getByTestId('patients-handle-submit-button-edit-patient-sheet').click();

  // Step 7: Search and verify the updated patient
  await searchField.fill('');
  await searchField.fill(updatedEmail);

  const updatedPatientRow = page.getByTestId(/^row-/).filter({ hasText: updatedEmail });
  await expect(updatedPatientRow).toBeVisible();
  await expect(updatedPatientRow).toContainText(updatedFirstName);
  await expect(updatedPatientRow).toContainText(updatedLastName);

  // Step 8: Delete the patient
  await updatedPatientRow.getByTestId('patients-handle-delete-patient-button').click();

  const confirmDeleteButton = page.getByTestId('confirmation-modal-confirm-button');
  await expect(confirmDeleteButton).toBeVisible();
  await confirmDeleteButton.click();

  // Step 9: Search again and verify the patient is deleted
  await searchField.fill('');
  await searchField.fill(updatedEmail);
  await expect(updatedPatientRow).toHaveCount(0);

});