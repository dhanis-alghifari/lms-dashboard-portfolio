import { chooseAction, confirmAction, expect, openMenu, test } from './fixtures.ts';

test('an organization is created, used, renamed and deleted', async ({ page }) => {
  await page.goto('/organizations');
  await page.getByRole('button', { name: 'Create Organization' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Create' }).click();
  await expect(page.getByText('Organization name is required')).toBeVisible();
  await page.getByLabel('Organization Name').fill('Evening Class');
  await page.getByRole('dialog').getByRole('button', { name: 'Create' }).click();
  await expect(page.getByRole('button', { name: 'Actions for Evening Class' })).toBeVisible();

  await openMenu(page, 'Students');
  await page.getByRole('button', { name: 'Invite Student' }).click();
  await page.getByRole('dialog').getByRole('combobox').click();
  await expect(page.getByRole('option', { name: 'Evening Class' })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');

  await openMenu(page, 'Organizations');
  await chooseAction(page, 'Evening Class', 'Edit');
  await page.getByLabel('Organization Name').fill('Night Class');
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /Save|Update/ })
    .click();
  await chooseAction(page, 'Night Class', 'Delete');
  await confirmAction(page, 'Delete');
  await expect(page.getByRole('button', { name: 'Actions for Night Class' })).toBeHidden();
});
