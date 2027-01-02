import { chooseAction, confirmAction, expect, findToast, IMAGE_FILE, test } from './fixtures.ts';

const VIDEO_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

test('a course is created, edited and deleted', async ({ page }) => {
  await page.goto('/courses');
  await page.getByRole('button', { name: 'Create Course' }).click();
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  await expect(page.getByText('Title is required')).toBeVisible();
  await expect(page.getByText('Select a mentor')).toBeVisible();
  await expect(page.getByText('Select at least one organization')).toBeVisible();

  const dialog = page.getByRole('dialog', { name: 'Add Course' });
  await dialog.locator('input[type=file]').setInputFiles(IMAGE_FILE);
  await dialog.getByLabel('Mentor').click();
  await page.getByRole('option').first().click();
  await dialog.getByLabel('Title').fill('Testing Basics');
  await dialog.getByLabel('Description').fill('Write a first test.');
  await dialog.getByLabel('Organization').click();
  await page.getByRole('dialog', { name: 'Organization' }).getByText('Cohort 1').click();
  await page.keyboard.press('Escape');
  await dialog.getByRole('button', { name: 'Create' }).click();
  await expect(findToast(page, 'Course created')).toBeVisible();

  await chooseAction(page, 'Testing Basics', 'Edit');
  await page.getByLabel('Title').fill('Testing in Practice');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.getByRole('button', { name: 'Actions for Testing in Practice' })).toBeVisible();

  await page.getByPlaceholder('Search by title or description').fill('Testing in Practice');
  await expect(page.getByText('1 - 1 of 1')).toBeVisible();

  await page.getByRole('button', { name: 'Actions for Testing in Practice' }).click();
  await page.getByRole('menuitem').last().click();
  await page.getByRole('dialog').getByRole('button').last().click();
  await expect(page.getByRole('button', { name: 'Actions for Testing in Practice' })).toBeHidden();
});

test('sections and lessons are added, moved and deleted', async ({ page }) => {
  await page.goto('/courses/1');
  for (const name of ['Numbers', 'Text']) {
    await page.getByRole('button', { name: 'Create Section' }).click();
    await page.getByLabel('Section Name').fill(name);
    await page.getByRole('button', { name: 'Create', exact: true }).click();
    await expect(page.getByRole('link', { name })).toBeVisible();
  }
  await chooseAction(page, 'Text', 'Move Up');
  await expect(page.getByRole('row').nth(1)).toContainText('Text');

  await page.getByRole('link', { name: 'Numbers' }).click();
  await page.getByRole('button', { name: 'Create Module' }).click();
  await page.getByLabel('Title').fill('Binary');
  await page.getByLabel('Description').fill('Count with two digits.');
  await page.getByLabel('YouTube URL').fill('https://example.com/video');
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  await expect(page.getByText('Enter a link to one YouTube video')).toBeVisible();
  await page.getByLabel('YouTube URL').fill(VIDEO_URL);
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  await expect(findToast(page, 'Module created')).toBeVisible();

  await chooseAction(page, 'Binary', 'Edit');
  await page.getByLabel('Title').fill('Binary Numbers');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.getByRole('button', { name: 'Actions for Binary Numbers' })).toBeVisible();

  await chooseAction(page, 'Binary Numbers', 'Delete');
  await confirmAction(page, 'Delete');
  await expect(page.getByRole('button', { name: 'Actions for Binary Numbers' })).toBeHidden();
});

test('a course is published and opened as a student', async ({ page }) => {
  await page.goto('/courses/1');
  await page.getByRole('link', { name: 'Visit' }).click();
  await expect(page.getByText('Preview only.')).toBeVisible();
  await expect(page.getByText('This course has no lessons yet.')).toBeVisible();

  await page.goBack();
  await page.getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(findToast(page, 'Course published')).toBeVisible();
  await page.getByRole('link', { name: 'Visit' }).click();
  await expect(page.getByRole('heading', { name: 'Programming Fundamentals' })).toBeVisible();
  await expect(page.getByText('Preview only.')).toBeHidden();
});

test('the student view lists every lesson with a video link', async ({ page }) => {
  await page.goto('/courses/4/visit');
  await expect(page.getByRole('heading', { name: 'Clear Pronunciation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Common English Mistakes' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Watch/ }).first()).toHaveAttribute(
    'href',
    /youtube\.com|youtu\.be/
  );
});

test('a published course can be unpublished', async ({ page }) => {
  await page.goto('/courses/4');
  await page.getByRole('button', { name: 'Unpublish' }).click();
  await confirmAction(page, 'Unpublish');
  await expect(findToast(page, 'Course unpublished')).toBeVisible();
  await page.getByRole('link', { name: 'Visit' }).click();
  await expect(page.getByText('Preview only.')).toBeVisible();
});
