import { test, expect } from '@playwright/test';
import { login } from '../pages/login';
import { DynamicTablePage } from '../pages/DynamicTablePage';

test.describe('Dynamic Table', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();

    const dynamicTablePage = new DynamicTablePage(page);
    await dynamicTablePage.goToAdvancedElements();
  });

  test('Load data, sum all salaries, and log department counts', async ({ page }) => {
    const dynamicTablePage = new DynamicTablePage(page);
    const section = page.locator('section[aria-label="Dynamic Table"]');

    // 1. Initial state - placeholder text shown and table not rendered yet
    await expect(section.getByText("Click 'Load Data' to load table")).toBeVisible();
    await expect(page.getByTestId('dynamic-table')).not.toBeVisible();

    // 2. Click Load Data and handle the loader until table is visible
    await dynamicTablePage.loadTableData();
    await expect(page.getByTestId('dynamic-table')).toBeVisible();
    await expect(section.getByText('Loading data...')).not.toBeVisible();

    // 3. Calculate and verify total salary across all rows
    const totalSalary = await dynamicTablePage.getTotalSalary();
    console.log('Total Salary:', totalSalary);
    expect(totalSalary).toBe(401000);

    // 4. Count and log employees per department
    const departmentCounts = await dynamicTablePage.getDepartmentCounts();
    console.log('Department Counts:', departmentCounts);
    for (const [department, count] of Object.entries(departmentCounts)) {
      console.log(`${department}: ${count}`);
    }

    expect(departmentCounts['Engineering']).toBe(2);
    expect(departmentCounts['HR']).toBe(1);
    expect(departmentCounts['Finance']).toBe(1);
    expect(departmentCounts['Marketing']).toBe(1);
  });
});
