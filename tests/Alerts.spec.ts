import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Alerts', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
    await page.getByText('Advanced Elements').click();
    await page.getByTestId('simple-alert-btn').waitFor({ state: 'visible' });
  });

  test('Simple Alert - verify dialog message and accept', async ({ page }) => {
    const section = page.locator('section[aria-label="Alerts"]');
    const simpleAlertBtn = section.getByTestId('simple-alert-btn');

    // 1. Listen for simple alert dialog and accept it
    let dialogType = '';
    let dialogMessage = '';
    page.once('dialog', async (dialog) => {
      dialogType = dialog.type();
      dialogMessage = dialog.message();
      await dialog.accept();
    });

    // 2. Trigger Simple Alert and verify dialog details
    await simpleAlertBtn.click();
    expect(dialogType).toBe('alert');
    expect(dialogMessage).toBe('This is a simple alert!');
    await expect(section.getByTestId('alert-result')).not.toBeVisible();
  });

  test('Confirmation Alert - accept and dismiss both update result text', async ({ page }) => {
    const section = page.locator('section[aria-label="Alerts"]');
    const confirmAlertBtn = section.getByTestId('confirm-alert-btn');
    const result = section.getByTestId('alert-result');

    // 1. Accept confirmation alert
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('Do you confirm this action?');
      await dialog.accept();
    });
    await confirmAlertBtn.click();
    await expect(result).toBeVisible();
    await expect(result).toHaveText('You confirmed the action.');

    // 2. Dismiss confirmation alert
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('Do you confirm this action?');
      await dialog.dismiss();
    });
    await confirmAlertBtn.click();
    await expect(result).toBeVisible();
    await expect(result).toHaveText('You cancelled the action.');
  });

  test('Prompt Alert - enter text on accept and handle dismiss', async ({ page }) => {
    const section = page.locator('section[aria-label="Alerts"]');
    const promptAlertBtn = section.getByTestId('prompt-alert-btn');
    const result = section.getByTestId('alert-result');

    // 1. Accept prompt alert with input text
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('prompt');
      expect(dialog.message()).toBe('Please enter your name:');
      await dialog.accept('Playwright');
    });
    await promptAlertBtn.click();
    await expect(result).toBeVisible();
    await expect(result).toHaveText('You entered: Playwright');

    // 2. Dismiss prompt alert
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('prompt');
      expect(dialog.message()).toBe('Please enter your name:');
      await dialog.dismiss();
    });
    await promptAlertBtn.click();
    await expect(result).toBeVisible();
    await expect(result).toHaveText('You cancelled the prompt.');
  });
});
