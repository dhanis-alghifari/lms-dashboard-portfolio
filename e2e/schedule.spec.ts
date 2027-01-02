import { expect, test } from './fixtures.ts';

test('the calendar changes month and cohort', async ({ page }) => {
  await page.goto('/schedule?cohort=1&month=2026-12');
  await expect(page.getByRole('heading', { name: 'Dec 2026' })).toBeVisible();
  await page.getByRole('button', { name: /next/i }).click();
  await expect(page.getByRole('heading', { name: 'Jan 2027' })).toBeVisible();
  await expect(page).toHaveURL(/month=2027-01/);

  await page.getByRole('combobox', { name: 'Cohort' }).click();
  await page.getByRole('option', { name: 'Cohort 2' }).click();
  await expect(page).toHaveURL(/cohort=2/);
});
