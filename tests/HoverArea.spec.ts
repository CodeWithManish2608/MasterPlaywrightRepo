import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Hover Area', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('should display hover text on hover and hide it when mouse moves away', async ({ page }) => {
    const section = page.locator('#hover-area-section');
    const hoverArea = section.getByTestId('hover-area');
    const hoverText = section.getByTestId('hover-text');

    // 1. Initial state - hover area is visible and hover text is not visible
    await expect(hoverArea).toBeVisible();
    await expect(hoverArea).toHaveText('Hover over me');
    await expect(hoverText).not.toBeVisible();

    // 2. Hover over the area and verify message appears
    await hoverArea.hover();
    await expect(hoverText).toBeVisible();
    await expect(hoverText).toHaveText('This text appears on hover!');

    // 3. Move mouse away and verify message is hidden again
    await page.mouse.move(0, 0);
    await expect(hoverText).not.toBeVisible();
  });
});
