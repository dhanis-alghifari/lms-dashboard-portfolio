import {
  chooseAction,
  confirmAction,
  expect,
  findToast,
  openMenu,
  pickDate,
  test,
} from './fixtures.ts';

test('an assignment goes from draft to published, schedule and deletion', async ({ page }) => {
  await page.goto('/assignments?cohort=1');
  await page.getByText('Create Assignment').click();
  await page.getByRole('button', { name: 'Save Draft' }).click();
  await expect(page.getByText('Title is required')).toBeVisible();
  await expect(page.getByText('Long description is required')).toBeVisible();

  await page.getByLabel('Title', { exact: true }).fill('Test a Login Form');
  await page.getByLabel('Short Description').fill('Cover the happy path first.');
  await page.getByRole('textbox', { name: 'Long Description' }).click();
  await page.keyboard.type('/head');
  await page.getByRole('option', { name: 'Heading 3' }).click();
  await page.keyboard.type('What to test');
  await page.keyboard.press('Enter');
  await page.keyboard.type('Start with a correct password.');
  await pickDate(page, 'Available Date', 10);
  await pickDate(page, 'Due Date', 12, '18:00');
  await page.getByRole('button', { name: 'Save Draft' }).click();
  await expect(page).toHaveURL(/\/assignments\?/);

  await page.getByPlaceholder('Search by title').fill('Test a Login Form');
  await chooseAction(page, 'Test a Login Form', 'View');
  await expect(page.getByRole('heading', { name: 'What to test' })).toBeVisible();
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(findToast(page, 'Assignment published')).toBeVisible();

  await page.getByRole('link', { name: 'Edit Content' }).click();
  await expect(page.getByRole('textbox', { name: 'Long Description' })).toContainText(
    'Start with a correct password.'
  );
  await page.getByLabel('Title', { exact: true }).fill('Test a Signup Form');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.getByRole('heading', { name: 'Test a Signup Form' })).toBeVisible();

  await openMenu(page, 'Schedule');
  await page.getByRole('button', { name: /Test a Signup Form/ }).click();
  await page
    .getByRole('listitem')
    .filter({ hasText: 'Test a Signup Form' })
    .getByRole('link', { name: 'View assignment' })
    .click();
  await page.getByRole('button', { name: 'Unpublish' }).click();
  await confirmAction(page, 'Unpublish');
  await expect(findToast(page, 'Assignment unpublished')).toBeVisible();

  await openMenu(page, 'Assignments');
  await page.getByPlaceholder('Search by title').fill('Test a Signup Form');
  await chooseAction(page, 'Test a Signup Form', 'Delete');
  await confirmAction(page, 'Delete');
  await expect(page.getByRole('button', { name: 'Actions for Test a Signup Form' })).toBeHidden();
});
