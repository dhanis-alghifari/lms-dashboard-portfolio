import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createQueryParams } from '../src/utils/queryParams.ts';

describe('createQueryParams', () => {
  test('positive: every filled value is sent in order', () => {
    assert.equal(
      createQueryParams({ offset: 10, limit: 20, query: 'mia', published: true }),
      'offset=10&limit=20&query=mia&published=true'
    );
  });

  test('negative: missing and empty values are left out', () => {
    assert.equal(createQueryParams({ query: '', status: null, cohort: undefined }), '');
  });

  test('edge: zero and false are real values', () => {
    assert.equal(createQueryParams({ offset: 0, published: false }), 'offset=0&published=false');
  });

  test('edge: characters with a meaning in a URL stay part of the value', () => {
    const search = createQueryParams({ query: 'a&b=c #1 é' });
    assert.equal(new URLSearchParams(search).get('query'), 'a&b=c #1 é');
    assert.equal([...new URLSearchParams(search).keys()].length, 1);
  });
});
