import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { readImageFile } from '../src/utils/imageFile.ts';

const LIMIT_BYTES = 2 * 1024 * 1024;

class TestFileReader {
  result = '';
  onload = () => {};

  async readAsDataURL(file: File) {
    const content = Buffer.from(await file.arrayBuffer()).toString('base64');
    this.result = `data:${file.type};base64,${content}`;
    this.onload();
  }
}

Object.assign(globalThis, { FileReader: TestFileReader });

function createFile(type: string, size: number) {
  return new File([new Uint8Array(size)], 'photo', { type });
}

describe('readImageFile', () => {
  for (const type of ['image/png', 'image/jpeg', 'image/webp']) {
    test(`positive: reads ${type}`, async () => {
      assert.equal(await readImageFile(createFile(type, 3)), `data:${type};base64,AAAA`);
    });
  }

  for (const type of ['image/svg+xml', 'image/gif', 'application/pdf', '']) {
    test(`negative: refuses ${type || 'a file without a type'}`, async () => {
      await assert.rejects(readImageFile(createFile(type, 3)), /PNG, JPG or WebP/);
    });
  }

  test('edge: accepts exactly 2 MB and refuses one byte more', async () => {
    const image = await readImageFile(createFile('image/png', LIMIT_BYTES));
    assert.ok(image.startsWith('data:image/png;base64,'));
    await assert.rejects(readImageFile(createFile('image/png', LIMIT_BYTES + 1)), /up to 2 MB/);
  });
});
