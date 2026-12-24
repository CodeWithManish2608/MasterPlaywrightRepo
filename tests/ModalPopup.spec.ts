import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Modal Popup', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
    await page.getByText('Advanced Elements').click();
    await page.getByTestId('open-modal-btn').waitFor({ state: 'visible' });
  });

  test('should open modal, verify content, and close via close icon and footer buttons', async ({ page }) => {
    const section = page.locator('section[aria-label="Modal Popup"]');
    const openBtn = section.getByTestId('open-modal-btn');
    const modalOverlay = section.getByTestId('modal-overlay');
    const modal = section.getByTestId('modal');

    // 1. Initial state - modal is not visible
    await expect(modalOverlay).not.toBeVisible();

    // 2. Open modal and verify title, body, and buttons
    await openBtn.click();
    await expect(modalOverlay).toBeVisible();
    await expect(modal).toBeVisible();
    await expect(modal.locator('#modal-title')).toHaveText('Sample Modal');
    await expect(modal.locator('.modal-body p')).toContainText('This is a sample modal dialog.');

    // 3. Close using header close (✕) button
    await modal.getByTestId('modal-close-btn').click();
    await expect(modalOverlay).not.toBeVisible();

    // 4. Reopen and close using footer Close button
    await openBtn.click();
    await expect(modal).toBeVisible();
    await modal.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(modalOverlay).not.toBeVisible();

    // 5. Reopen and close using Save Changes button
    await openBtn.click();
    await expect(modal).toBeVisible();
    await modal.getByTestId('modal-save-btn').click();
    await expect(modalOverlay).not.toBeVisible();
  });

  test('should close modal when clicking backdrop overlay', async ({ page }) => {
    const section = page.locator('section[aria-label="Modal Popup"]');
    const openBtn = section.getByTestId('open-modal-btn');
    const modalOverlay = section.getByTestId('modal-overlay');

    // 1. Open modal
    await openBtn.click();
    await expect(modalOverlay).toBeVisible();

    // 2. Click outside modal content on the overlay backdrop
    await modalOverlay.click({ position: { x: 10, y: 10 } });
    await expect(modalOverlay).not.toBeVisible();
  });
});
