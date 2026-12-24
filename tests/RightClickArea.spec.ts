import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Right Click Area', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('should open context menu with actions on right click and close after selecting an option', async ({ page }) => {
    const section = page.locator('#right-click-section');
    const rightClickArea = section.getByTestId('right-click-area');
    const contextMenu = section.getByTestId('context-menu');
    const copyOption = contextMenu.getByTestId('context-menu-copy');
    const pasteOption = contextMenu.getByTestId('context-menu-paste');
    const deleteOption = contextMenu.getByTestId('context-menu-delete');

    // 1. Initial state - right click area is visible and context menu is hidden
    await expect(rightClickArea).toBeVisible();
    await expect(rightClickArea).toHaveText('Right click in this area');
    await expect(contextMenu).not.toBeVisible();

    // 2. Left click should not open the context menu
    await rightClickArea.click();
    await expect(contextMenu).not.toBeVisible();

    // 3. Right click opens context menu with Copy, Paste, and Delete options
    await rightClickArea.click({ button: 'right' });
    await expect(contextMenu).toBeVisible();
    await expect(copyOption).toBeVisible();
    await expect(copyOption).toHaveText('Copy');
    await expect(pasteOption).toBeVisible();
    await expect(pasteOption).toHaveText('Paste');
    await expect(deleteOption).toBeVisible();
    await expect(deleteOption).toHaveText('Delete');

    // 4. Selecting an option closes the context menu
    await copyOption.click();
    await expect(contextMenu).not.toBeVisible();
  });

  test('should close context menu when clicking outside', async ({ page }) => {
    const section = page.locator('#right-click-section');
    const rightClickArea = section.getByTestId('right-click-area');
    const contextMenu = section.getByTestId('context-menu');

    // 1. Right click to open context menu
    await rightClickArea.click({ button: 'right' });
    await expect(contextMenu).toBeVisible();

    // 2. Click outside the context menu and verify it closes
    await section.getByRole('heading', { name: 'Right Click Area' }).click();
    await expect(contextMenu).not.toBeVisible();
  });
});
