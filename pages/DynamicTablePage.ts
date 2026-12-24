import { Page } from '@playwright/test';

export class DynamicTablePage {
  constructor(private page: Page) {}

  // Navigate to the Advanced Elements page where Dynamic Table is located
  async goToAdvancedElements() {
    await this.page.getByText('Advanced Elements').click();
    await this.page.getByTestId('load-data-btn').waitFor({ state: 'visible' });
  }

  // Click Load Data, wait for the loader to disappear, and wait for the table to render
  async loadTableData() {
    const loadBtn = this.page.getByTestId('load-data-btn');
    const loader = this.page.locator('.spinner[role="status"]');
    const table = this.page.getByTestId('dynamic-table');

    await loadBtn.click();
    await loader.waitFor({ state: 'hidden' });
    await table.waitFor({ state: 'visible' });
  }

  // Loop through all rows and return the total salary across all employees
  async getTotalSalary(): Promise<number> {
    const rows = this.page.locator('#dynamic-table tbody tr');
    const rowCount = await rows.count();
    let totalSalary = 0;

    for (let i = 0; i < rowCount; i++) {
      const salaryText = (await rows.nth(i).locator('td').nth(3).innerText()).trim();
      const cleanSalary = salaryText.replace('$', '').split(',').join('');
      totalSalary += Number(cleanSalary);
    }

    return totalSalary;
  }

  // Loop through all rows and count employees per department
  async getDepartmentCounts(): Promise<Record<string, number>> {
    const rows = this.page.locator('#dynamic-table tbody tr');
    const rowCount = await rows.count();
    const departmentCounts: Record<string, number> = {};

    for (let i = 0; i < rowCount; i++) {
      const department = (await rows.nth(i).locator('td').nth(2).innerText()).trim();

      if (departmentCounts[department]) {
        departmentCounts[department] += 1;
      } else {
        departmentCounts[department] = 1;
      }
    }

    return departmentCounts;
  }
}
