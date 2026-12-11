

const { test, expect } = require('@playwright/test');

test('Login, Create and Update Patient', async ({ page }) => {

  // Step 1: Login
  await page.goto('https://admin.staging.migranium.com/sign-in');

  await page.locator('#email').fill('testw3154@gmail.com');
  await page.locator('#password').fill('Test1234@');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page).toHaveURL('https://admin.staging.migranium.com/');

  // Step 2: Open Patients Page
  await page.goto('https://admin.staging.migranium.com/dashboard/patients');

  // Step 3: Create Patient
  await page.getByTestId('patients-on-confirm-button').click();

  await page.getByTestId('patients-first-name-input').fill('playwright');
  await page.getByTestId('patients-last-name-input').fill('migranium');
  await page.getByTestId('patients-email-input').fill('playwright@gmail.com');

  await page.getByTestId('patients-saving-button').click();

  // Step 4: Click Done
  const doneButton = page.getByTestId('patients-handle-done-button');
  await expect(doneButton).toBeVisible();
  await doneButton.click();

  // Step 5: Search Created Patient
  const searchField = page.getByTestId('patients-input');

  await expect(searchField).toBeVisible();
  await searchField.fill('playwright@gmail.com');

  // Step 6: Verify Patient Found
  await expect(page.getByText('playwright@gmail.com')).toBeVisible();

  // Step 7: Find Patient Row and Click Edit
  const patientRow = page.getByTestId(/^row-/).filter({
    hasText: 'playwright@gmail.com'
  });

  await expect(patientRow).toBeVisible();

  const editButton = patientRow.getByTestId(
    'patients-handle-edit-patient-button'
  );

  await editButton.click();

  // Step 8: Update Patient Details
  await page.getByTestId('patients-first-name-input').fill('Updated');
  await page.getByTestId('patients-last-name-input').fill('Patient');
  await page.getByTestId('patients-email-input').fill('updated@gmail.com');

  // Step 9: Save Updated Patient
  await page.getByTestId(
    'patients-handle-submit-button-edit-patient-sheet'
  ).click();

  // Step 10: Search Updated Patient
  await searchField.fill('');
  await searchField.fill('updated@gmail.com');

  // Step 11: Verify Updated Patient Found
  const updatedPatientRow = page.getByTestId(/^row-/).filter({
    hasText: 'updated@gmail.com'
  });

  await expect(updatedPatientRow).toBeVisible();

  // Step 11: Click Delete Button
  const deleteButton = updatedPatientRow.getByTestId(
    'patients-handle-delete-patient-button'
  );

  await deleteButton.click();

  // Step 12: Verify Confirmation Modal
  const confirmDeleteButton = page.getByTestId(
    'confirmation-modal-confirm-button'
  );

  await expect(confirmDeleteButton).toBeVisible();

  // Step 13: Confirm Delete Patient
  await confirmDeleteButton.click();

  // Step 14: Search Deleted Patient
  await searchField.fill('');
  await searchField.fill('updated@gmail.com');

  // Step 15: Verify Patient Is Deleted
  await expect(updatedPatientRow).toHaveCount(0);



});
