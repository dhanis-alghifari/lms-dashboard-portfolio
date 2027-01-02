import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { loadAppModule } from './appModules.ts';

const { parsePage, parsePageSize } = await loadAppModule('/src/utils/parsePagination.ts');

describe('parsePage', () => {
  test('positive: a page number from the address is used', () => {
    assert.equal(parsePage('1'), 1);
    assert.equal(parsePage('7'), 7);
  });

  for (const value of ['abc', '-1', '1.5', 'Infinity', 'NaN']) {
    test(`negative: ${value} opens the first page`, () => {
      assert.equal(parsePage(value), 1);
    });
  }

  test('edge: missing, empty and zero open the first page', () => {
    assert.equal(parsePage(null), 1);
    assert.equal(parsePage(''), 1);
    assert.equal(parsePage('0'), 1);
  });

  test('edge: a page whose offset is too large to count opens the first page', () => {
    const largestPage = Math.floor(Number.MAX_SAFE_INTEGER / 100);
    assert.equal(parsePage(String(largestPage), 100), largestPage);
    assert.equal(parsePage(String(largestPage + 1), 100), 1);
  });
});

describe('parsePageSize', () => {
  test('positive: each size in the menu is used', () => {
    for (const size of [10, 20, 50, 100]) assert.equal(parsePageSize(String(size)), size);
  });

  test('negative: a size outside the menu becomes 10', () => {
    for (const value of ['15', '-10', '1000', 'all']) assert.equal(parsePageSize(value), 10);
  });

  test('edge: missing and zero become 10', () => {
    for (const value of [null, '', '0']) assert.equal(parsePageSize(value), 10);
  });
});
