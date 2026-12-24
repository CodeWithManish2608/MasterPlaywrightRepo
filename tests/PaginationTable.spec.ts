import { test, expect } from '@playwright/test';
import { login } from '../pages/login';
import { PaginationTablePage } from '../pages/PaginationTablePage';

test.describe('Pagination Table', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();

    const paginationTablePage = new PaginationTablePage(page);
    await paginationTablePage.goToAdvancedElements();
  });

  test('should navigate between pages using Next and Previous buttons', async ({ page }) => {
    const pagination = new PaginationTablePage(page);
    const rows = pagination.getTableRows();
    const summary = pagination.getSummaryText();
    const prevBtn = pagination.getPreviousButton();
    const nextBtn = pagination.getNextButton();

    // 1. Initial state on page 1
    await expect(summary).toHaveText('Showing 1-10 of 55 records');
    await expect(rows).toHaveCount(10);
    await expect(rows.first().locator('td').first()).toHaveText('1');
    await expect(rows.last().locator('td').first()).toHaveText('10');
    await expect(prevBtn).toBeDisabled();
    await expect(nextBtn).toBeEnabled();
    await expect(pagination.getPageButton(1)).toHaveAttribute('aria-current', 'page');

    // 2. Navigate to page 2 using Next button
    await pagination.goToNextPage();
    await expect(summary).toHaveText('Showing 11-20 of 55 records');
    await expect(rows).toHaveCount(10);
    await expect(rows.first().locator('td').first()).toHaveText('11');
    await expect(rows.last().locator('td').first()).toHaveText('20');
    await expect(prevBtn).toBeEnabled();
    await expect(nextBtn).toBeEnabled();
    await expect(pagination.getPageButton(2)).toHaveAttribute('aria-current', 'page');
    await expect(pagination.getPageButton(1)).not.toHaveAttribute('aria-current', 'page');

    // 3. Navigate back to page 1 using Previous button
    await pagination.goToPreviousPage();
    await expect(summary).toHaveText('Showing 1-10 of 55 records');
    await expect(rows.first().locator('td').first()).toHaveText('1');
    await expect(prevBtn).toBeDisabled();
    await expect(pagination.getPageButton(1)).toHaveAttribute('aria-current', 'page');
  });

  test('should jump to the last page and verify boundary state and partial row count', async ({ page }) => {
    const pagination = new PaginationTablePage(page);
    const rows = pagination.getTableRows();
    const summary = pagination.getSummaryText();
    const prevBtn = pagination.getPreviousButton();
    const nextBtn = pagination.getNextButton();

    // 1. Jump directly to last page (page 6)
    await pagination.goToPage(6);
    await expect(summary).toHaveText('Showing 51-55 of 55 records');
    await expect(rows).toHaveCount(5);
    await expect(rows.first().locator('td').first()).toHaveText('51');
    await expect(rows.last().locator('td').first()).toHaveText('55');
    await expect(prevBtn).toBeEnabled();
    await expect(nextBtn).toBeDisabled();
    await expect(pagination.getPageButton(6)).toHaveAttribute('aria-current', 'page');

    // 2. Navigate to page 5 using Previous button
    await pagination.goToPreviousPage();
    await expect(summary).toHaveText('Showing 41-50 of 55 records');
    await expect(rows).toHaveCount(10);
    await expect(rows.first().locator('td').first()).toHaveText('41');
    await expect(rows.last().locator('td').first()).toHaveText('50');
    await expect(nextBtn).toBeEnabled();
    await expect(pagination.getPageButton(5)).toHaveAttribute('aria-current', 'page');
  });
});
