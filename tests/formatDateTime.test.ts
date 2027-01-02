process.env.TZ = 'Asia/Jakarta';

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { formatDateTime } from '../src/utils/formatDateTime.ts';

const normalizeSpaces = (text: string) => text.replace(/\s/g, ' ');

describe('formatDateTime', () => {
  test('positive: shows the local date and time', () => {
    assert.equal(normalizeSpaces(formatDateTime('2026-06-05T11:02:00.000Z')), '2026-06-05 6:02 PM');
  });

  test('negative: unreadable text shows a dash', () => {
    assert.equal(formatDateTime('yesterday'), '-');
    assert.equal(formatDateTime('2026-13-45T00:00:00Z'), '-');
  });

  test('edge: a missing value shows a dash', () => {
    assert.equal(formatDateTime(undefined), '-');
    assert.equal(formatDateTime(null), '-');
    assert.equal(formatDateTime(''), '-');
  });

  test('edge: midnight belongs to the new day', () => {
    assert.equal(
      normalizeSpaces(formatDateTime('2026-12-31T17:00:00.000Z')),
      '2027-01-01 12:00 AM'
    );
  });
});
