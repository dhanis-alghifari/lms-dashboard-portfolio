// Runs as if the computer were in New York, to prove the device timezone has no effect.
process.env.TZ = 'America/New_York';

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatWibLongDate,
  formatWibTime,
  getWibRange,
  toWibDateKey,
  wibInputToIso,
} from '../src/utils/wibDate.ts';

test('a typed time is read as Jakarta time', () => {
  assert.equal(wibInputToIso('2026-08-03T19:00'), '2026-08-03T12:00:00.000Z');
});

test('times and dates are shown in Jakarta time', () => {
  assert.equal(formatWibTime('2026-08-03T12:00:00Z'), '07:00 PM');
  assert.equal(formatWibLongDate('2026-08-03T12:00:00Z'), 'Mon, Aug 03, 2026');
});

test('17:00 UTC on December 31 is already January 1 in Jakarta', () => {
  assert.equal(toWibDateKey('2026-12-31T16:59:59Z'), '2026-12-31');
  assert.equal(toWibDateKey('2026-12-31T17:00:00Z'), '2027-01-01');
});

test('a date range covers whole Jakarta days', () => {
  assert.deepEqual(getWibRange('2026-08-01', '2026-08-31'), {
    from: '2026-07-31T17:00:00.000Z',
    to: '2026-08-31T16:59:59.999Z',
  });
});
