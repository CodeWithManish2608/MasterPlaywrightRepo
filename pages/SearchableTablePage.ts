import { Page } from '@playwright/test';

export class SearchableTablePage {
  constructor(private page: Page) {}

  // Navigate to the Advanced Elements page where Searchable Table is located
  async goToAdvancedElements() {
    await this.page.getByText('Advanced Elements').click();
    await this.page.getByTestId('searchable-table').waitFor({ state: 'visible' });
  }

  getSearchInput() {
    return this.page.getByTestId('table-search-input');
  }

  getTableRows() {
    return this.page.locator('#searchable-table tbody tr');
  }

  async search(query: string) {
    await this.getSearchInput().fill(query);
  }

  async clearSearch() {
    await this.getSearchInput().clear();
  }
}
