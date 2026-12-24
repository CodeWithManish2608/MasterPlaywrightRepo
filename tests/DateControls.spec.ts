import { test, expect } from '@playwright/test';
import { login } from '../pages/login';

test.describe('Date Controls', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.doLogin();
  });

  test('Date Picker and Time Picker - select date and time and verify values', async ({ page }) => {
    const section = page.locator('#date-controls-section');
    const datePicker = section.getByTestId('date-picker');
    const timePicker = section.getByTestId('time-picker');
    const dateValue = section.getByTestId('date-value');
    const timeValue = section.getByTestId('time-value');

    // 1. Initial state - inputs are empty and value displays are hidden
    await expect(datePicker).toHaveValue('');
    await expect(timePicker).toHaveValue('');
    await expect(dateValue).not.toBeVisible();
    await expect(timeValue).not.toBeVisible();

    // 2. Select Date (YYYY-MM-DD format for input[type="date"])
    const testDate = '2026-05-15';
    await datePicker.fill(testDate);
    await expect(datePicker).toHaveValue(testDate);
    await expect(dateValue).toBeVisible();
    await expect(dateValue).toHaveText(`Selected: ${testDate}`);

    // 3. Select Time (HH:mm format for input[type="time"])
    const testTime = '14:30';
    await timePicker.fill(testTime);
    await expect(timePicker).toHaveValue(testTime);
    await expect(timeValue).toBeVisible();
    await expect(timeValue).toHaveText(`Selected: ${testTime}`);
  });

  test('Date Range - select Start Date and End Date and verify values', async ({ page }) => {
    const section = page.locator('#date-controls-section');
    const startDateInput = section.getByTestId('date-range-start');
    const endDateInput = section.getByTestId('date-range-end');
    const startDateValue = section.getByTestId('start-date-value');
    const endDateValue = section.getByTestId('end-date-value');

    // 1. Initial state - inputs are empty and values are hidden
    await expect(startDateInput).toHaveValue('');
    await expect(endDateInput).toHaveValue('');
    await expect(startDateValue).not.toBeVisible();
    await expect(endDateValue).not.toBeVisible();

    // 2. Select Start Date
    const startDate = '2026-06-01';
    await startDateInput.fill(startDate);
    await expect(startDateInput).toHaveValue(startDate);
    await expect(startDateValue).toBeVisible();
    await expect(startDateValue).toHaveText(`Start: ${startDate}`);

    // 3. Select End Date
    const endDate = '2026-06-15';
    await endDateInput.fill(endDate);
    await expect(endDateInput).toHaveValue(endDate);
    await expect(endDateValue).toBeVisible();
    await expect(endDateValue).toHaveText(`End: ${endDate}`);
  });
});
