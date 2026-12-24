import { Page } from '@playwright/test';

export class PaginationTablePage {
  constructor(private page: Page) {}

  // Navigate to the Advanced Elements page where Pagination Table is located
  async goToAdvancedElements() {
    await this.page.getByText('Advanced Elements').click();
    await this.page.getByTestId('pagination-table').waitFor({ state: 'visible' });
  }

  getSection() {
    return this.page.locator('section[aria-label="Pagination Table"]');
  }

  getTableRows() {
    return this.page.locator('#pagination-table tbody tr');
  }

  getSummaryText() {
    return this.getSection().locator('p.text-muted');
  }

  getPreviousButton() {
    return this.page.getByTestId('page-prev');
  }

  getNextButton() {
    return this.page.getByTestId('page-next');
  }

  getPageButton(pageNumber: number) {
    return this.page.getByTestId(`page-${pageNumber}`);
  }

  async goToNextPage() {
    await this.getNextButton().click();
  }

  async goToPreviousPage() {
    await this.getPreviousButton().click();
  }

  async goToPage(pageNumber: number) {
    await this.getPageButton(pageNumber).click();
  }
}
