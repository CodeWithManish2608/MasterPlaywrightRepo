import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Delayed Element', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
    await page.getByText('Advanced Elements').click();
    await page.getByTestId('show-delay-btn').waitFor({ state: 'visible' });
  });

  test('should disable button, show waiting status, and reveal element after delay', async ({ page }) => {
    const section = page.locator('section[aria-label="Delayed Element"]');
    const showDelayBtn = section.getByTestId('show-delay-btn');
    const delayStatus = section.getByTestId('delay-status');
    const delayedElement = section.getByTestId('delayed-element');

    // 1. Initial state - button enabled, delayed element and status hidden
    await expect(showDelayBtn).toBeEnabled();
    await expect(delayStatus).not.toBeVisible();
    await expect(delayedElement).not.toBeVisible();

    // 2. Click button and verify waiting status / disabled state
    await showDelayBtn.click();
    await expect(showDelayBtn).toBeDisabled();
    await expect(delayStatus).toBeVisible();
    await expect(delayStatus).toHaveText('Waiting 5 seconds...');

    // 3. Wait for delayed element to appear after 5 seconds
    await expect(delayedElement).toBeVisible({ timeout: 10000 });
    await expect(delayedElement).toHaveText('This element appeared after a 5 second delay!');
    await expect(delayStatus).not.toBeVisible();
    await expect(showDelayBtn).toBeEnabled();
  });
});
