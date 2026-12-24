import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test('Text Inputs', async ({ page }) => {
  // Dummy test data
  const testData = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    password: 'Password123!',
    feedback: 'This is automated test feedback for text inputs.'
  };

  const x = new login(page);
  await x.doLogin();

  // Text Inputs Section
  const textInputsSection = page.locator('#text-inputs-section');

  // Fill form fields
  await textInputsSection.getByTestId('first-name').fill(testData.firstName);
  await textInputsSection.getByTestId('last-name').fill(testData.lastName);
  await textInputsSection.getByTestId('email').fill(testData.email);
  await textInputsSection.getByTestId('password').fill(testData.password);
  await textInputsSection.getByTestId('feedback').fill(testData.feedback);

  // Click Submit button inside the form
  await textInputsSection.getByRole('button', { name: 'Submit' }).click();

  // Verify success message after submit
  const successMessage = textInputsSection.getByTestId('submit-success-message');
  await expect(successMessage).toBeVisible();
  await expect(successMessage).toHaveText('details saved successfully');
});

