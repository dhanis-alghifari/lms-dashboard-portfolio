import { expect, test } from './fixtures.ts';

test.use({ isSignedIn: false });

test('a visitor signs in with the sample details and signs out again', async ({ page }) => {
  await page.goto('/students');
  await expect(page).toHaveURL(/\/login$/);

  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/students/);

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Students', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Account menu' }).click();
  await page.getByRole('menuitem').click();
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
});

test('the login form explains invalid input', async ({ page }) => {
  await page.goto('/login');
  await page.getByPlaceholder('Enter your email').fill('not-an-email');
  await page.getByPlaceholder('Enter your password').fill('123');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page.getByText('Please enter a valid email address.')).toBeVisible();
  await expect(page.getByText('Password must be at least 6 characters')).toBeVisible();

  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(page.getByPlaceholder('Enter your password')).toHaveAttribute('type', 'text');
});
