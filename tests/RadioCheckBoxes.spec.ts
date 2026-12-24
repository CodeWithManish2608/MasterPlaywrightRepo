import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Radio Buttons and Checkboxes', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('Radio Buttons - select and verify selection', async ({ page }) => {
    const radioSection = page.locator('#radio-buttons-section');
    const maleRadio = radioSection.getByTestId('gender-male');
    const femaleRadio = radioSection.getByTestId('gender-female');
    const otherRadio = radioSection.getByTestId('gender-other');
    const radioSelection = radioSection.getByTestId('radio-selection');

    // Verify initial state
    await expect(maleRadio).not.toBeChecked();
    await expect(femaleRadio).not.toBeChecked();
    await expect(otherRadio).not.toBeChecked();
    await expect(radioSelection).not.toBeVisible();

    // Select Male
    await maleRadio.check();
    await expect(maleRadio).toBeChecked();
    await expect(femaleRadio).not.toBeChecked();
    await expect(otherRadio).not.toBeChecked();
    await expect(radioSelection).toBeVisible();
    await expect(radioSelection).toHaveText('Selected: male');

    // Select Female and verify state switches
    await femaleRadio.check();
    await expect(femaleRadio).toBeChecked();
    await expect(maleRadio).not.toBeChecked();
    await expect(radioSelection).toHaveText('Selected: female');

    // Select Other
    await otherRadio.check();
    await expect(otherRadio).toBeChecked();
    await expect(femaleRadio).not.toBeChecked();
    await expect(radioSelection).toHaveText('Selected: other');
  });

  test('Checkboxes - check, uncheck, and verify selections', async ({ page }) => {
    const checkboxSection = page.locator('#checkboxes-section');
    const termsCheckbox = checkboxSection.getByTestId('terms-checkbox');
    const newsletterCheckbox = checkboxSection.getByTestId('newsletter-checkbox');
    const productUpdatesCheckbox = checkboxSection.getByTestId('product-updates-checkbox');
    const checkboxSelection = checkboxSection.getByTestId('checkbox-selection');

    // Verify initial state
    await expect(termsCheckbox).not.toBeChecked();
    await expect(newsletterCheckbox).not.toBeChecked();
    await expect(productUpdatesCheckbox).not.toBeChecked();
    await expect(checkboxSelection).not.toBeVisible();

    // Check "Terms and Conditions"
    await termsCheckbox.check();
    await expect(termsCheckbox).toBeChecked();
    await expect(checkboxSelection).toBeVisible();
    await expect(checkboxSelection).toHaveText('Checked: Terms and Conditions');

    // Check "Product Updates"
    await productUpdatesCheckbox.check();
    await expect(productUpdatesCheckbox).toBeChecked();
    await expect(checkboxSelection).toHaveText('Checked: Terms and Conditions, Product Updates');

    // Check "Newsletter Subscription"
    await newsletterCheckbox.check();
    await expect(newsletterCheckbox).toBeChecked();
    await expect(checkboxSelection).toHaveText('Checked: Terms and Conditions, Newsletter Subscription, Product Updates');

    // Uncheck "Terms and Conditions"
    await termsCheckbox.uncheck();
    await expect(termsCheckbox).not.toBeChecked();
    await expect(checkboxSelection).toHaveText('Checked: Newsletter Subscription, Product Updates');
  });
});
