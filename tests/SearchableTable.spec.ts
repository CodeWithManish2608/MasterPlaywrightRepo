import { test, expect } from '@playwright/test';
import { login } from '../pages/login';
import { SearchableTablePage } from '../pages/SearchableTablePage';

test.describe('Searchable Table', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();

    const searchableTablePage = new SearchableTablePage(page);
    await searchableTablePage.goToAdvancedElements();
  });

  test('should filter table rows by name or department (case-insensitive) and restore on clear', async ({ page }) => {
    const searchableTablePage = new SearchableTablePage(page);
    const rows = searchableTablePage.getTableRows();

    // 1. Capture initial row count
    const initialRowCount = await rows.count();
    expect(initialRowCount).toBeGreaterThan(1);

    // 2. Search by department using lowercase query
    await searchableTablePage.search('engineering');
    const filteredCount = await rows.count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(initialRowCount);

    for (let i = 0; i < filteredCount; i++) {
      await expect(rows.nth(i).locator('td').nth(2)).toHaveText('Engineering');
    }

    // 3. Clear search and verify all initial rows are restored
    await searchableTablePage.clearSearch();
    await expect(rows).toHaveCount(initialRowCount);

    // 4. Search by employee name from the first row
    const firstRowName = (await rows.first().locator('td').nth(1).innerText()).trim();
    const firstName = firstRowName.split(' ')[0];
    await searchableTablePage.search(firstName);
    const nameMatchCount = await rows.count();
    expect(nameMatchCount).toBeGreaterThan(0);
    for (let i = 0; i < nameMatchCount; i++) {
      await expect(rows.nth(i).locator('td').nth(1)).toContainText(firstName);
    }
  });

  test('should show "No results found" when search query matches no rows', async ({ page }) => {
    const searchableTablePage = new SearchableTablePage(page);
    const rows = searchableTablePage.getTableRows();

    // 1. Enter a non-matching search query
    await searchableTablePage.search('NoSuchEmployeeOrDept123');

    // 2. Verify empty state row is displayed
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toHaveText('No results found');
  });
});
