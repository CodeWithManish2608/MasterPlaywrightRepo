import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Disabled To Enabled', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
    await page.getByText('Advanced Elements').click();
    await page.getByTestId('enable-input-btn').waitFor({ state: 'visible' });
  });

  test('should enable disabled input, allow typing, and disable it again', async ({ page }) => {
    const section = page.locator('section[aria-label="Disabled To Enabled"]');
    const toggleBtn = section.getByTestId('enable-input-btn');
    const input = section.getByTestId('disabled-input');

    // 1. Initial state - input is disabled and button says "Enable Input"
    await expect(toggleBtn).toHaveText('Enable Input');
    await expect(input).toBeDisabled();

    // 2. Click Enable Input and verify input becomes editable
    await toggleBtn.click();
    await expect(toggleBtn).toHaveText('Disable Input');
    await expect(input).toBeEnabled();

    // 3. Type into the newly enabled input and verify value
    await input.fill('Hello Enabled');
    await expect(input).toHaveValue('Hello Enabled');

    // 4. Click Disable Input and verify input is disabled again
    await toggleBtn.click();
    await expect(toggleBtn).toHaveText('Enable Input');
    await expect(input).toBeDisabled();
  });
});
