import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Double Click Button', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('should not show message on single click', async ({ page }) => {
    const section = page.locator('#double-click-section');
    const doubleClickBtn = section.getByTestId('double-click-btn');
    const message = section.getByTestId('double-click-message');

    // 1. Initial state - button is visible and message is not visible
    await expect(doubleClickBtn).toBeVisible();
    await expect(doubleClickBtn).toHaveText('Double Click Me');
    await expect(message).not.toBeVisible();

    // 2. Single click should not trigger the double-click message
    await doubleClickBtn.click();
    await expect(message).not.toBeVisible();
  });

  test('should display success message on double click', async ({ page }) => {
    const section = page.locator('#double-click-section');
    const doubleClickBtn = section.getByTestId('double-click-btn');
    const message = section.getByTestId('double-click-message');

    // 1. Initial state - message is not visible
    await expect(message).not.toBeVisible();

    // 2. Double click the button and verify success message appears
    await doubleClickBtn.dblclick();
    await expect(message).toBeVisible();
    await expect(message).toHaveText('Double click detected successfully!');
  });
});
