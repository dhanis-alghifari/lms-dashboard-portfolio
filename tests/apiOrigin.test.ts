import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { parseApiOrigin } from '../src/utils/apiOrigin.ts';

describe('parseApiOrigin', () => {
  test('positive: an https origin is kept', () => {
    assert.equal(parseApiOrigin('https://api.example.com'), 'https://api.example.com');
    assert.equal(parseApiOrigin('https://api.example.com:8443'), 'https://api.example.com:8443');
  });

  for (const value of [
    'http://api.example.com',
    'api.example.com',
    'https://',
    'https://api.example.com/v1',
    'https://api.example.com?key=1',
    'https://user:secret@api.example.com',
    'https://*.example.com',
    'javascript:alert(1)',
  ]) {
    test(`negative: refuses ${value}`, () => {
      assert.equal(parseApiOrigin(value), null);
    });
  }

  test('edge: a missing or blank value is refused', () => {
    assert.equal(parseApiOrigin(undefined), null);
    assert.equal(parseApiOrigin(''), null);
    assert.equal(parseApiOrigin('   '), null);
  });

  test('edge: outer spaces and one trailing slash are removed', () => {
    assert.equal(parseApiOrigin('  https://api.example.com/  '), 'https://api.example.com');
    assert.equal(parseApiOrigin('https://api.example.com//'), null);
  });
});
