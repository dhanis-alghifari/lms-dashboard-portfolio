import { chooseAction, confirmAction, expect, IMAGE_FILE, openMenu, test } from './fixtures.ts';

test('a mentor is created, edited, assigned and deleted', async ({ page }) => {
  await page.goto('/mentors');
  await page.getByRole('button', { name: 'Create Mentor' }).click();
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  await expect(page.getByText('First Name is required')).toBeVisible();
  await expect(page.getByText('Content is required')).toBeVisible();

  const files = page.locator('input[type=file]');
  await files.nth(0).setInputFiles(IMAGE_FILE);
  await files.nth(1).setInputFiles(IMAGE_FILE);
  await page.getByLabel('First Name').fill('Tessa');
  await page.getByLabel('Last Name').fill('Quill');
  await page.getByLabel('Title').fill('QA Engineer');
  await page.getByPlaceholder('Enter expertise').fill('Testing');
  await page.keyboard.press('Enter');
  await page.getByLabel('Description', { exact: true }).fill('Helps teams release with care.');
  await page.getByRole('textbox', { name: 'Content' }).fill('Ten years of testing.');
  await expect(page.getByText('4 words')).toBeVisible();
  await page.getByRole('button', { name: 'Create', exact: true }).click();

  await page.getByRole('button', { name: 'About Tessa Quill' }).click();
  await expect(page.getByRole('dialog').getByText('Ten years of testing.')).toBeVisible();
  await page.getByRole('dialog').getByText('Edit', { exact: true }).click();
  await page.getByLabel('Title').fill('Lead QA Engineer');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.getByText('Lead QA Engineer')).toBeVisible();

  await openMenu(page, 'Courses');
  await chooseAction(page, 'Programming Fundamentals', 'Edit');
  await page.getByLabel('Mentor').click();
  await page.getByRole('option', { name: 'Tessa Quill' }).click();
  await page.getByRole('button', { name: 'Update' }).click();

  await openMenu(page, 'Mentors');
  await page.getByRole('button', { name: 'About Tessa Quill' }).click();
  await page.getByRole('dialog').getByText('Edit', { exact: true }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await confirmAction(page, 'Delete');
  await expect(page).toHaveURL(/\/mentors$/);
  await expect(page.getByRole('button', { name: 'About Tessa Quill' })).toBeHidden();

  await openMenu(page, 'Courses');
  await chooseAction(page, 'Programming Fundamentals', 'Edit');
  await expect(page.getByLabel('Mentor')).toContainText('Select mentor');
});
