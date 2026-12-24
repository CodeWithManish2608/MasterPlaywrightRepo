import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Links', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('Normal Link - verify attributes and click behavior', async ({ page }) => {
    const section = page.locator('#links-section');
    const normalLink = section.getByTestId('normal-link');

    // 1. Verify link visibility, text and href attribute
    await expect(normalLink).toBeVisible();
    await expect(normalLink).toHaveText('Normal Link');
    await expect(normalLink).toHaveAttribute('href', '#normal-link');

    // 2. Click normal link and verify URL updates with hash
    await normalLink.click();
    expect(page.url()).toContain('#normal-link');
  });

  test('External Link - verify attributes and new tab opens Playwright Docs', async ({ page }) => {
    const section = page.locator('#links-section');
    const externalLink = section.getByTestId('external-link');

    // 1. Verify link visibility, text, target and rel attributes
    await expect(externalLink).toBeVisible();
    await expect(externalLink).toHaveText('External Link (Playwright Docs)');
    await expect(externalLink).toHaveAttribute('href', 'https://playwright.dev');
    await expect(externalLink).toHaveAttribute('target', '_blank');
    await expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');

    // 2. Click external link and handle popup / new page tab
    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
      externalLink.click(),
    ]);

    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/playwright\.dev/);
    await newPage.close();
  });
});
