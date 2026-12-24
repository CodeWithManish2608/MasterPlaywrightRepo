import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Navigation Tabs', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('should display default active tab and switch between tabs with correct content', async ({ page }) => {
    const section = page.locator('#navigation-tabs-section');

    // Tab buttons
    const profileTab = section.getByTestId('tab-profile');
    const settingsTab = section.getByTestId('tab-settings');
    const reportsTab = section.getByTestId('tab-reports');

    // Tab panels
    const profileContent = section.getByTestId('tab-content-profile');
    const settingsContent = section.getByTestId('tab-content-settings');
    const reportsContent = section.getByTestId('tab-content-reports');

    // 1. Initial State: Profile tab is active by default
    await expect(profileTab).toHaveAttribute('aria-selected', 'true');
    await expect(profileTab).toHaveClass(/active/);
    await expect(profileContent).toBeVisible();
    await expect(profileContent).toHaveText('User profile information will be displayed here.');

    await expect(settingsTab).toHaveAttribute('aria-selected', 'false');
    await expect(settingsContent).toBeHidden();

    await expect(reportsTab).toHaveAttribute('aria-selected', 'false');
    await expect(reportsContent).toBeHidden();

    // 2. Switch to Settings tab
    await settingsTab.click();
    await expect(settingsTab).toHaveAttribute('aria-selected', 'true');
    await expect(settingsTab).toHaveClass(/active/);
    await expect(settingsContent).toBeVisible();
    await expect(settingsContent).toHaveText('Application settings and preferences.');

    await expect(profileTab).toHaveAttribute('aria-selected', 'false');
    await expect(profileContent).toBeHidden();
    await expect(reportsContent).toBeHidden();

    // 3. Switch to Reports tab
    await reportsTab.click();
    await expect(reportsTab).toHaveAttribute('aria-selected', 'true');
    await expect(reportsTab).toHaveClass(/active/);
    await expect(reportsContent).toBeVisible();
    await expect(reportsContent).toHaveText('Analytics reports and dashboards.');

    await expect(settingsTab).toHaveAttribute('aria-selected', 'false');
    await expect(settingsContent).toBeHidden();
    await expect(profileContent).toBeHidden();

    // 4. Switch back to Profile tab
    await profileTab.click();
    await expect(profileTab).toHaveAttribute('aria-selected', 'true');
    await expect(profileContent).toBeVisible();
    await expect(profileContent).toHaveText('User profile information will be displayed here.');
    await expect(reportsContent).toBeHidden();
  });
});
