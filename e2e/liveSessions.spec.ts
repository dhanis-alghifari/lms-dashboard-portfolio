import {
  chooseAction,
  confirmAction,
  expect,
  findToast,
  openMenu,
  pickDate,
  test,
} from './fixtures.ts';

test('a live session is created, joined from the schedule, edited and deleted', async ({
  page,
}) => {
  await page.goto('/live-sessions?cohort=1');
  await page.getByRole('button', { name: 'Create Live Session' }).click();
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  await expect(page.getByText('Title is required')).toBeVisible();
  await expect(page.getByText('Start time is required')).toBeVisible();

  const dialog = page.getByRole('dialog', { name: /Live Session/ });
  await dialog.getByLabel('Organization').click();
  await page.getByRole('option', { name: 'Cohort 1' }).click();
  await dialog.getByLabel('Title').fill('Testing Workshop');
  await dialog.getByLabel('Description').fill('Write tests together.');
  await pickDate(page, 'Start Time', 13, '09:00');
  await pickDate(page, 'End Time', 13, '08:00');
  await dialog.getByRole('button', { name: 'Create' }).click();
  await expect(page.getByText('End time must be after the start time')).toBeVisible();

  await dialog.getByRole('button', { name: /^End Time/ }).click();
  await page.getByLabel('End Time, hour and minute').fill('10:30');
  await page.getByRole('button', { name: 'Done' }).click();
  await dialog.getByRole('button', { name: 'Create' }).click();
  await expect(findToast(page, 'Live session created')).toBeVisible();

  await openMenu(page, 'Schedule');
  await page.getByRole('button', { name: /Testing Workshop/ }).click();
  const session = page.getByRole('listitem').filter({ hasText: 'Testing Workshop' });
  await expect(session.getByText('9:00 am - 10:30 am')).toBeVisible();
  await expect(session.getByRole('link', { name: 'Join Meeting' })).toHaveAttribute(
    'href',
    'https://zoom.us/join'
  );
  await page.keyboard.press('Escape');

  await openMenu(page, 'Live Sessions');
  await page.getByPlaceholder('Search by title').fill('Testing Workshop');
  await chooseAction(page, 'Testing Workshop', 'Edit');
  await page.getByLabel('Title').fill('Testing Clinic');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(findToast(page, 'Live session updated')).toBeVisible();

  await page.getByPlaceholder('Search by title').fill('Testing Clinic');
  await chooseAction(page, 'Testing Clinic', 'Delete');
  await confirmAction(page, 'Delete');
  await expect(page.getByText('No live sessions match your search')).toBeVisible();
});
