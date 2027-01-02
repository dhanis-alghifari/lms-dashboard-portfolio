import { expect, findToast, test } from './fixtures.ts';

test('the password form checks its fields before it is accepted', async ({ page }) => {
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Update Password' }).click();
  await expect(page.getByText('Current password is required')).toBeVisible();

  await page.getByPlaceholder('Current Password', { exact: true }).fill('sample-old');
  await page.getByPlaceholder('New Password', { exact: true }).fill('sample-new');
  await page.getByPlaceholder('Confirm New Password').fill('different');
  await page.getByRole('button', { name: 'Update Password' }).click();
  await expect(page.getByText('Passwords do not match')).toBeVisible();

  await page.getByPlaceholder('Confirm New Password').fill('sample-new');
  await page.getByRole('button', { name: 'Update Password' }).click();
  await expect(findToast(page, 'Password form works')).toBeVisible();
});
