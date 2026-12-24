import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Window / Tab Sections', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
    await page.getByText('Advanced Elements').click();
    await page.getByTestId('open-window-btn').waitFor({ state: 'visible' });
  });

  test('Open New Window - opens a new popup window', async ({ page }) => {
    const section = page.locator('section[aria-label="Window / Tab Sections"]');
    const openWindowBtn = section.getByTestId('open-window-btn');

    // 1. Click Open New Window and wait for popup
    const [popup] = await Promise.all([
      page.waitForEvent('popup'),
      openWindowBtn.click(),
    ]);

    await popup.waitForLoadState();
    console.log('New Window URL:', popup.url());
    expect(popup.url()).not.toBe('');
    await popup.close();
  });

  test('Open New Tab - opens a new browser tab', async ({ page }) => {
    const section = page.locator('section[aria-label="Window / Tab Sections"]');
    const openTabBtn = section.getByTestId('open-tab-btn');

    // 1. Click Open New Tab and wait for new tab
    const [newTab] = await Promise.all([
      page.waitForEvent('popup'),
      openTabBtn.click(),
    ]);

    await newTab.waitForLoadState();
    console.log('New Tab URL:', newTab.url());
    expect(newTab.url()).not.toBe('');
    await newTab.close();
  });

  test('Open Multiple Windows - opens multiple popup windows', async ({ page, context }) => {
    const section = page.locator('section[aria-label="Window / Tab Sections"]');
    const openMultiBtn = section.getByTestId('open-multi-windows-btn');

    const initialPagesCount = context.pages().length;

    // 1. Collect newly opened pages when clicking Open Multiple Windows
    const openedPages: typeof page[] = [];
    const onPage = (newPage: typeof page) => openedPages.push(newPage);
    context.on('page', onPage);

    await openMultiBtn.click();

    // 2. Wait for at least 2 new windows to open
    await expect.poll(() => openedPages.length, { timeout: 10000 }).toBeGreaterThanOrEqual(2);
    context.off('page', onPage);

    console.log('Multiple Windows count:', openedPages.length);
    for (const p of openedPages) {
      await p.waitForLoadState();
      console.log('Window URL:', p.url());
      await p.close();
    }

    expect(context.pages().length).toBe(initialPagesCount);
  });
});
