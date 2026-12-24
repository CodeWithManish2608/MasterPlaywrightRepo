import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Dropdowns', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('Single Select - Select Country dropdown', async ({ page }) => {
    const dropdownSection = page.locator('#dropdowns-section');
    const countryDropdown = dropdownSection.getByTestId('country-dropdown');
    const countrySelection = dropdownSection.getByTestId('country-selection');

    // Verify initial state
    await expect(countryDropdown).toHaveValue('');
    await expect(countrySelection).not.toBeVisible();

    // Select country by value
    await countryDropdown.selectOption('india');
    await expect(countryDropdown).toHaveValue('india');
    await expect(countrySelection).toBeVisible();
    await expect(countrySelection).toHaveText('Selected: India');

    // Select country by label
    await countryDropdown.selectOption({ label: 'USA' });
    await expect(countryDropdown).toHaveValue('usa');
    await expect(countrySelection).toHaveText('Selected: USA');
  });

  test('Multi Select - Select Skills dropdown', async ({ page }) => {
    const dropdownSection = page.locator('#dropdowns-section');
    const skillsDropdown = dropdownSection.getByTestId('skills-dropdown');
    const trigger = skillsDropdown.locator('.multi-select-trigger');

    // Verify initial state shows placeholder
    await expect(trigger).toContainText('Select skills...');

    // Open multi-select dropdown
    await trigger.click();

    // Select multiple skills
    const playwrightOption = page.getByTestId('skill-option-playwright');
    const typescriptOption = page.getByTestId('skill-option-typescript');

    await playwrightOption.click();
    await typescriptOption.click();

    // Verify tags are added
    await expect(trigger.getByText('Playwright')).toBeVisible();
    await expect(trigger.getByText('TypeScript')).toBeVisible();

    // Remove one tag using the remove button (x)
    await trigger.getByRole('button', { name: 'Remove Playwright' }).click();

    // Verify 'Playwright' tag is removed but 'TypeScript' remains
    await expect(trigger.getByText('Playwright')).not.toBeVisible();
    await expect(trigger.getByText('TypeScript')).toBeVisible();
  });

  test('Searchable Dropdown - Search Framework autocomplete', async ({ page }) => {
    const dropdownSection = page.locator('#dropdowns-section');
    const searchInput = dropdownSection.getByTestId('searchable-dropdown');

    // Type in search framework input
    await searchInput.fill('Re');

    // Verify filtered options are shown
    const reactOption = dropdownSection.getByTestId('search-option-react');
    await expect(reactOption).toBeVisible();

    // Select "React" option
    await reactOption.click();

    // Verify input value is updated
    await expect(searchInput).toHaveValue('React');

    // Test non-matching query displays 'No results found'
    await searchInput.fill('UnknownFramework');
    await expect(dropdownSection.getByText('No results found')).toBeVisible();
  });
});
