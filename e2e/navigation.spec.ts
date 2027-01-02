import { expect, openMenu, test } from './fixtures.ts';

const MENUS = [
  ['Students', 'Students'],
  ['Courses', 'Courses'],
  ['Schedule', 'Schedule'],
  ['Live Sessions', 'Live Sessions'],
  ['Assignments', 'Assignments'],
  ['Mentors', 'Mentors'],
  ['Organizations', 'Organization'],
  ['Settings', 'Settings'],
];

test('every menu opens its page', async ({ page }) => {
  await page.goto('/students');
  for (const [label, title] of MENUS) {
    await openMenu(page, label);
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await expect(page.getByRole('button', { name: 'Expand sidebar' })).toBeVisible();
});

const MISSING_PAGES = [
  ['/courses/99999', 'Course not found'],
  ['/courses/99999/visit', 'Course not found'],
  ['/courses/4/sections/99', 'Section not found'],
  ['/assignments/99999', 'Assignment not found'],
  ['/assignments/99999/edit', 'Assignment not found'],
  ['/mentors/99999/edit', 'Mentor not found'],
];

for (const [path, message] of MISSING_PAGES) {
  test(`${path} says that it does not exist`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText(message)).toBeVisible();
  });
}
