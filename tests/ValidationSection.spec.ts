import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Validation Section', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('should show error when required field is empty', async ({ page }) => {
    const section = page.locator('#validation-section');
    const requiredField = section.getByTestId('required-field');
    const validateBtn = section.getByTestId('validate-btn');
    const errorMessage = section.getByTestId('error-message');
    const successMessage = section.getByTestId('success-message');

    // 1. Initial state
    await expect(requiredField).toHaveValue('');
    await expect(errorMessage).not.toBeVisible();
    await expect(successMessage).not.toBeVisible();

    // 2. Click Validate with empty fields
    await validateBtn.click();

    // 3. Verify required field error message
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Required field cannot be empty');
    await expect(successMessage).not.toBeVisible();
  });

  test('should show error when email is invalid or missing @', async ({ page }) => {
    const section = page.locator('#validation-section');
    const requiredField = section.getByTestId('required-field');
    const emailField = section.getByTestId('validation-email');
    const validateBtn = section.getByTestId('validate-btn');
    const errorMessage = section.getByTestId('error-message');
    const successMessage = section.getByTestId('success-message');

    // 1. Fill valid required field but invalid email
    await requiredField.fill('Test Value');
    await emailField.fill('invalidemail.com');

    // 2. Click Validate
    await validateBtn.click();

    // 3. Verify email error message
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Please enter a valid email');
    await expect(successMessage).not.toBeVisible();
  });

  test('should show success message when all fields are valid', async ({ page }) => {
    const section = page.locator('#validation-section');
    const requiredField = section.getByTestId('required-field');
    const emailField = section.getByTestId('validation-email');
    const validateBtn = section.getByTestId('validate-btn');
    const errorMessage = section.getByTestId('error-message');
    const successMessage = section.getByTestId('success-message');

    // 1. Fill valid inputs in both fields
    await requiredField.fill('Test Value');
    await emailField.fill('test.user@example.com');

    // 2. Click Validate
    await validateBtn.click();

    // 3. Verify success message
    await expect(successMessage).toBeVisible();
    await expect(successMessage).toHaveText('All validations passed!');
    await expect(errorMessage).not.toBeVisible();
  });
});
