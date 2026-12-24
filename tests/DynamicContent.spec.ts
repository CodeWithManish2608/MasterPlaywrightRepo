import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Dynamic Content', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
    await page.getByText('Advanced Elements').click();
    await page.getByTestId('show-hidden-btn').waitFor({ state: 'visible' });
  });

  test('should toggle hidden element visibility and update button label', async ({ page }) => {
    const section = page.locator('section[aria-label="Dynamic Content"]');
    const toggleBtn = section.getByTestId('show-hidden-btn');
    const hiddenElement = section.getByTestId('hidden-element');

    // 1. Initial state - element is hidden and button says "Show Hidden Element"
    await expect(toggleBtn).toBeVisible();
    await expect(toggleBtn).toHaveText('Show Hidden Element');
    await expect(hiddenElement).not.toBeVisible();

    // 2. Click button to reveal hidden element
    await toggleBtn.click();
    await expect(hiddenElement).toBeVisible();
    await expect(hiddenElement).toHaveText('This element was hidden and is now visible!');
    await expect(toggleBtn).toHaveText('Hide Element');

    // 3. Click button again to hide the element
    await toggleBtn.click();
    await expect(hiddenElement).not.toBeVisible();
    await expect(toggleBtn).toHaveText('Show Hidden Element');
  });
});
