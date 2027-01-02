import type { Page } from '@playwright/test';
import { expect, IMAGE_FILE, test } from './fixtures.ts';

async function openEditor(page: Page) {
  await page.goto('/mentors/create');
  const editor = page.getByRole('textbox', { name: 'Content' });
  await editor.click();
  return editor;
}

async function setBlock(page: Page, name: string) {
  await page.getByRole('button', { name: /^Block type/ }).click();
  await page.getByRole('menuitem', { name }).click();
}

test('blocks are changed from the toolbar', async ({ page }) => {
  const editor = await openEditor(page);
  await page.keyboard.type('Experience');
  await setBlock(page, 'Heading 3');
  await expect(editor.getByRole('heading', { level: 3, name: 'Experience' })).toBeVisible();

  await setBlock(page, 'Bulleted List');
  await expect(editor.locator('ul li')).toHaveText('Experience');
  await setBlock(page, 'Numbered List');
  await expect(editor.locator('ol li')).toHaveText('Experience');
  await setBlock(page, 'Code');
  await expect(editor.locator('code')).toHaveText('Experience');
  await setBlock(page, 'Paragraph');
  await expect(editor.locator('p')).toHaveText('Experience');
});

test('text is styled, undone and redone', async ({ page }) => {
  const editor = await openEditor(page);
  await expect(page.getByRole('button', { name: 'Undo' })).toBeDisabled();
  await page.keyboard.type('Important');
  await page.keyboard.press('ControlOrMeta+a');
  await page.getByRole('button', { name: 'Bold' }).click();
  await expect(editor.locator('strong')).toHaveText('Important');

  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(editor.locator('strong')).toHaveCount(0);
  await page.getByRole('button', { name: 'Redo' }).click();
  await expect(editor.locator('strong')).toHaveText('Important');
});

test('the slash menu works with the keyboard', async ({ page }) => {
  const editor = await openEditor(page);
  await page.keyboard.type('/num');
  await expect(page.getByRole('option')).toHaveText('Numbered List');
  await page.keyboard.press('Enter');
  await page.keyboard.type('First');
  await expect(editor.locator('ol li')).toHaveText('First');
});

test('links and images are inserted', async ({ page }) => {
  const editor = await openEditor(page);
  await page.getByRole('button', { name: 'Insert' }).click();
  await page.getByRole('menuitem', { name: 'Link' }).click();
  const dialog = page.getByRole('dialog', { name: 'Insert Link' });
  await dialog.getByLabel('Text').fill('Portfolio');
  await dialog.getByLabel('Link', { exact: true }).fill('http://example.com');
  await dialog.getByRole('button', { name: 'Insert' }).click();
  await expect(page.getByText('Enter a link that starts with https://')).toBeVisible();
  await dialog.getByLabel('Link', { exact: true }).fill('https://example.com');
  await dialog.getByRole('button', { name: 'Insert' }).click();
  await expect(editor.locator('a')).toHaveAttribute('href', 'https://example.com');
  await expect(page.getByText('First Name is required')).toBeHidden();

  await page.getByLabel('Insert image').setInputFiles(IMAGE_FILE);
  await expect(editor.getByRole('img', { name: 'sample' })).toBeVisible();
});

test('saved content opens again without changes', async ({ page }) => {
  await page.goto('/assignments/1');
  const content = page.locator('main');
  await expect(content.getByRole('heading', { name: 'Introduce yourself' })).toBeVisible();
  const savedContent = await content.locator('article, section').first().innerHTML();

  await page.getByRole('link', { name: 'Edit Content' }).click();
  await page.getByRole('textbox', { name: 'Long Description' }).click();
  await page.keyboard.press('ControlOrMeta+End');
  await page.keyboard.type('x');
  await page.keyboard.press('Backspace');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(content.getByRole('heading', { name: 'Introduce yourself' })).toBeVisible();
  expect(await content.locator('article, section').first().innerHTML()).toBe(savedContent);
});
