import { Page } from '@playwright/test';

export class StaticTablePage {
  constructor(private page: Page) {}

  // Navigate to the Advanced Elements page where Static Table is located
  async goToAdvancedElements() {
    await this.page.getByText('Advanced Elements').click();
    await this.page.locator('#static-table').waitFor();
  }

  // Filter Sarah's row from the table and return her salary
  async getSarahSalary(): Promise<string> {
    const rows = this.page.locator('#static-table tbody tr');
    const sarahRow = rows.filter({ hasText: 'Sarah' });
    const salary = await sarahRow.locator('td').nth(3).innerText();
    return salary.trim();
  }

  // Loop through all rows and sum the salaries department wise
  async getSalarySumByDepartment(): Promise<Record<string, number>> {
    const rows = this.page.locator('#static-table tbody tr');
    const rowCount = await rows.count();

    const departmentSalarySum: Record<string, number> = {};

    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const department = (await row.locator('td').nth(2).innerText()).trim();
      const salaryText = (await row.locator('td').nth(3).innerText()).trim();

      // Convert "$85,000" to 85000
      const cleanSalary = salaryText.replace('$', '').split(',').join('');
      const salaryNumber = Number(cleanSalary);

      if (departmentSalarySum[department]) {
        departmentSalarySum[department] = departmentSalarySum[department] + salaryNumber;
      } else {
        departmentSalarySum[department] = salaryNumber;
      }
    }

    return departmentSalarySum;
  }
}
