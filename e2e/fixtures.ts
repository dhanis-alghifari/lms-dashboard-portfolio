import { test as base, expect, type Page } from '@playwright/test';

const PIXEL_PNG =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

export const IMAGE_FILE = {
  name: 'sample.png',
  mimeType: 'image/png',
  buffer: Buffer.from(PIXEL_PNG, 'base64'),
};

interface Fixtures {
  isSignedIn: boolean;
}

export const test = base.extend<Fixtures>({
  isSignedIn: [true, { option: true }],
  page: async ({ page, isSignedIn }, runTest) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('request', (request) => {
      if (new URL(request.url()).pathname.startsWith('/v1/')) errors.push(request.url());
    });
    if (isSignedIn) {
      await page.addInitScript(() => sessionStorage.setItem('lms-demo-session', 'open'));
    }
    await runTest(page);
    expect(errors).toEqual([]);
  },
});

export { expect };

export function openMenu(page: Page, label: string) {
  return page.locator('aside').getByRole('link', { name: label, exact: true }).click();
}

export async function chooseAction(page: Page, rowName: string, action: string) {
  await page
    .getByRole('button', { name: `Actions for ${rowName}` })
    .first()
    .click();
  await page.getByRole('menuitem', { name: action }).click();
}

export async function confirmAction(page: Page, name: string) {
  await page.getByRole('dialog').getByRole('button', { name, exact: true }).click();
}

export async function pickDate(page: Page, label: string, day: number, time?: string) {
  await page.getByRole('button', { name: label, exact: true }).click();
  const picker = page.getByRole('dialog', { name: label });
  await picker
    .getByRole('button', { name: new RegExp(`\\b${day}\\b`) })
    .first()
    .click();
  if (time) {
    await picker.getByLabel(`${label}, hour and minute`).fill(time);
    await picker.getByRole('button', { name: 'Done' }).click();
  }
  await expect(picker).toBeHidden();
}

export function findToast(page: Page, title: string) {
  return page.locator('li[role="status"], [data-state="open"]').getByText(title, { exact: true });
}
