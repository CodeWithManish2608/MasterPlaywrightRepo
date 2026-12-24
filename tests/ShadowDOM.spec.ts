import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Shadow DOM', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
    await page.getByText('Advanced Elements').click();
    await page.getByTestId('shadow-dom-section').waitFor({ state: 'visible' });
  });

  test('should interact with input and button inside Shadow DOM and verify result', async ({ page }) => {
    // Playwright locators automatically pierce open shadow roots
    const shadowHost = page.getByTestId('shadow-dom-section');
    const shadowInput = shadowHost.getByTestId('shadow-input');
    const shadowButton = shadowHost.getByTestId('shadow-button');
    const shadowResult = shadowHost.getByTestId('shadow-result');

    // 1. Initial state - input and button are visible, result is hidden
    await expect(shadowInput).toBeVisible();
    await expect(shadowButton).toBeVisible();
    await expect(shadowButton).toHaveText('Shadow Submit');
    await expect(shadowResult).not.toBeVisible();

    // 2. Fill input inside Shadow DOM and click Shadow Submit
    const testValue = 'Hello Shadow';
    await shadowInput.fill(testValue);
    await expect(shadowInput).toHaveValue(testValue);
    await shadowButton.click();

    // 3. Verify submission result inside Shadow DOM
    await expect(shadowResult).toBeVisible();
    await expect(shadowResult).toHaveText(`Shadow DOM submitted: ${testValue}`);
  });
});
