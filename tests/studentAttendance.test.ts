import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getAttendedMs,
  getMarksByDate,
  isPresent,
} from '../src/pages/Students/utils/studentAttendance.ts';

const MINUTE = 60_000;
const START = Date.parse('2026-08-03T12:00:00Z');
const at = (minute: number) => new Date(START + minute * MINUTE).toISOString();

// A session of 1000 minutes, so 0.1% is exactly one minute.
function session(segments: [number, number][], isRequired = true) {
  return {
    id: '1',
    startAt: at(0),
    endAt: at(1000),
    isRequired,
    segments: segments.map(([from, to]) => ({ joinedAt: at(from), leftAt: at(to) })),
  };
}

test('70% is present and 69.9% is not', () => {
  assert.equal(isPresent(session([[0, 700]])), true);
  assert.equal(isPresent(session([[0, 699]])), false);
  assert.equal(isPresent(session([])), false);
});

test('overlapping stretches and time outside the meeting are not counted twice', () => {
  const joinedTwice = session([
    [300, 500],
    [0, 400],
    [100, 200],
    [900, 1200],
  ]);
  assert.equal(getAttendedMs(joinedTwice), 600 * MINUTE);
  assert.equal(getAttendedMs(session([[-500, 100]])), 100 * MINUTE);
});

test('a day can hold both marks and optional sessions leave none', () => {
  const day = () => '2026-08-03';
  const marks = getMarksByDate([session([[0, 1000]]), session([])], day);
  assert.deepEqual(marks.get('2026-08-03'), { attended: true, missed: true });
  assert.equal(getMarksByDate([session([], false)], day).size, 0);
});
