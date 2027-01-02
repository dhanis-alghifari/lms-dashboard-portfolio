import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getCalendarWeeks,
  isSupportedMonth,
  parseMonthKey,
  shiftMonth,
} from '../src/components/calendar/calendar.utils.ts';

test('August 2026 starts on July 27 when weeks start on Monday', () => {
  const days = getCalendarWeeks({ year: 2026, month: 8 }, 1).flat();
  assert.equal(days.length, 42);
  assert.equal(days[0].dateKey, '2026-07-27');
  assert.equal(days[41].dateKey, '2026-09-06');
  assert.equal(days[5].dateKey, '2026-08-01');
  assert.equal(days[0].isOutsideMonth, true);
});

test('August 2026 starts on July 26 when weeks start on Sunday', () => {
  const days = getCalendarWeeks({ year: 2026, month: 8 }, 0).flat();
  assert.equal(days[0].dateKey, '2026-07-26');
  assert.equal(days[6].dateKey, '2026-08-01');
});

test('February follows the leap year rules', () => {
  for (const [year, length] of [
    [2024, 29],
    [2025, 28],
    [2100, 28],
  ]) {
    const days = getCalendarWeeks({ year, month: 2 }, 0).flat();
    assert.equal(days.filter((day) => !day.isOutsideMonth).length, length);
  }
});

test('the year changes between December and January', () => {
  assert.deepEqual(shiftMonth({ year: 2026, month: 12 }, 1), { year: 2027, month: 1 });
  assert.deepEqual(shiftMonth({ year: 2027, month: 1 }, -1), { year: 2026, month: 12 });
});

test('months outside the supported range are refused', () => {
  for (const text of ['', 'abc', '2026-00', '2026-13', '2026-8', '0099-01']) {
    assert.equal(parseMonthKey(text), null, text);
  }
  assert.deepEqual(parseMonthKey('2027-01'), { year: 2027, month: 1 });
  assert.equal(isSupportedMonth(shiftMonth({ year: 9999, month: 12 }, 1)), false);
});
