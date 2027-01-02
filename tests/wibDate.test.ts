process.env.TZ = 'America/New_York';

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatDaysBetween,
  formatWibDateTime,
  formatWibInput,
  formatWibLongDate,
  formatWibTime,
  getWibRange,
  isoToWibInput,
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

test('a saved time fills the form with the same Jakarta time', () => {
  const input = isoToWibInput('2026-12-31T17:30:00Z');
  assert.equal(input, '2027-01-01T00:30');
  assert.equal(wibInputToIso(input), '2026-12-31T17:30:00.000Z');
});

test('a chosen date reads like the design', () => {
  assert.equal(formatWibInput('2026-08-03T19:00'), 'August 3rd, 2026 - 07:00 PM');
  assert.equal(formatWibInput('2026-08-11T09:05'), 'August 11th, 2026 - 09:05 AM');
  assert.equal(formatWibInput('2026-08-22T00:00'), 'August 22nd, 2026 - 12:00 AM');
});

test('assignment deadlines use Jakarta time without a leading zero', () => {
  assert.equal(formatWibDateTime('2026-08-03T12:00:00Z'), 'Mon, Aug 03, 2026 - 7:00 pm');
});

test('durations count calendar days in Jakarta', () => {
  assert.equal(
    formatDaysBetween('2026-07-30T12:00:00Z', '2026-08-03T12:00:00Z'),
    '4 days duration'
  );
  assert.equal(formatDaysBetween('2026-12-31T16:59:00Z', '2026-12-31T17:00:00Z'), '1 day duration');
  assert.equal(
    formatDaysBetween('2026-08-02T17:00:00Z', '2026-08-03T12:00:00Z'),
    '0 days duration'
  );
});

test('negative: unreadable dates throw instead of showing a wrong day', () => {
  assert.throws(() => wibInputToIso('2026-13-01T10:00'), RangeError);
  assert.throws(() => wibInputToIso(''), RangeError);
  assert.throws(() => toWibDateKey('tomorrow'), RangeError);
});

test('edge: ordinals 11 to 13 and the end of a month', () => {
  const ordinals = ['01', '02', '11', '12', '13', '21', '23', '31'].map((day) =>
    formatWibInput(`2026-08-${day}T12:00`, false)
  );
  assert.deepEqual(
    ordinals,
    ['1st', '2nd', '11th', '12th', '13th', '21st', '23rd', '31st'].map(
      (day) => `August ${day}, 2026`
    )
  );
});

test('edge: February 29 counts in a leap year', () => {
  assert.equal(
    formatDaysBetween('2028-02-28T05:00:00Z', '2028-03-01T05:00:00Z'),
    '2 days duration'
  );
});
