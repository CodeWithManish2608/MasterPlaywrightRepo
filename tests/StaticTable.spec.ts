import { test, expect } from '@playwright/test';
import { login } from '../pages/login';
import { StaticTablePage } from '../pages/StaticTablePage';

test.describe('Static Table', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();

    const staticTablePage = new StaticTablePage(page);
    await staticTablePage.goToAdvancedElements();
  });

  test('Filter Sarah salary from static table', async ({ page }) => {
    const staticTablePage = new StaticTablePage(page);
    const sarahSalary = await staticTablePage.getSarahSalary();

    console.log('Sarah Salary:', sarahSalary);
    expect(sarahSalary).toBe('$72,000');
  });

  test('Sum all salaries department wise', async ({ page }) => {
    const staticTablePage = new StaticTablePage(page);
    const departmentTotals = await staticTablePage.getSalarySumByDepartment();

    console.log('Department Wise Salary Sum:', departmentTotals);
    expect(departmentTotals['Engineering']).toBe(177000);
    expect(departmentTotals['Marketing']).toBe(72000);
    expect(departmentTotals['Design']).toBe(78000);
    expect(departmentTotals['Sales']).toBe(68000);
  });
});
