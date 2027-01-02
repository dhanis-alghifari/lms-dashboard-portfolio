import { chooseAction, confirmAction, expect, findToast, test } from './fixtures.ts';

test('an admin searches, filters and pages through students', async ({ page }) => {
  await page.goto('/students');
  await expect(page.getByText('1 - 10 of 64')).toBeVisible();

  await page.getByRole('button', { name: 'Next page' }).click();
  await expect(page.getByText('11 - 20 of 64')).toBeVisible();

  await page.getByLabel('Rows per page').click();
  await page.getByRole('option', { name: '20', exact: true }).click();
  await expect(page.getByText('1 - 20 of 64')).toBeVisible();

  await page.getByPlaceholder(/Search/).fill('maya.kim');
  await expect(page.getByText('1 - 1 of 1')).toBeVisible();
  await expect(page.getByText('Maya Kim')).toBeVisible();

  await page.getByPlaceholder(/Search/).fill('nobody here');
  await expect(page.getByText('Maya Kim')).toBeHidden();
});

test('a new learning status is saved and shown in the profile', async ({ page }) => {
  await page.goto('/students');
  await chooseAction(page, 'Ari Lee', 'Update Status');
  await page.getByRole('dialog').getByRole('combobox').click();
  await page.getByRole('option', { name: 'Unpublished' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(findToast(page, 'Status updated')).toBeVisible();

  await chooseAction(page, 'Ari Lee', 'View Profile');
  const profile = page.getByRole('dialog', { name: 'Ari Lee' });
  await expect(profile.getByText('Unpublished')).toBeVisible();
  await expect(profile.getByText('Indonesia')).toBeVisible();
});

test('an invitation is validated, sent and revoked', async ({ page }) => {
  await page.goto('/students');
  await page.getByRole('button', { name: 'Invite Student' }).click();
  await page.getByRole('button', { name: 'Send Invitation' }).click();
  await expect(page.getByText('Email is required')).toBeVisible();
  await expect(page.getByText('Please select an organization')).toBeVisible();

  await page.getByLabel('Email').fill('new.student@example.com');
  await page.getByRole('dialog').getByRole('combobox').click();
  await page.getByRole('option', { name: 'Cohort 1' }).click();
  await page.getByLabel('Invitation Message').fill('Welcome to the class');
  await page.getByRole('button', { name: 'Send Invitation' }).click();

  await expect(findToast(page, 'Invitation sent')).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Pending' })).toHaveAttribute('data-state', 'active');

  await chooseAction(page, 'new.student@example.com', 'Revoke');
  await confirmAction(page, 'Revoke');
  await expect(
    page.getByRole('button', { name: 'Actions for new.student@example.com' })
  ).toBeHidden();
});
