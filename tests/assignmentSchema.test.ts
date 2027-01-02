import assert from 'node:assert/strict';
import test from 'node:test';
import { assignmentFormSchema } from '../src/pages/Assignments/schema/assignment.schema.ts';

const assignment = {
  title: 'Hotel website',
  shortDescription: 'Build a landing page',
  organizationId: 'cohort-2',
  availableAt: '2026-07-30T00:00',
  dueAt: '2026-08-03T19:00',
  longDescription: 'Use the desktop design.',
};

test('accepts a complete assignment with local dates', () => {
  assert.deepEqual(assignmentFormSchema.parse(assignment), assignment);
});

for (const field of Object.keys(assignment)) {
  test(`requires ${field}`, () => {
    const result = assignmentFormSchema.safeParse({ ...assignment, [field]: '' });
    assert.deepEqual(result.error?.issues[0].path, [field]);
  });
}

for (const dueAt of [
  '2026-07-29T23:59',
  assignment.availableAt,
  '2026-08-32T19:00',
  '2026-08-03T19:00Z',
]) {
  test(`rejects invalid deadline ${dueAt}`, () => {
    const result = assignmentFormSchema.safeParse({ ...assignment, dueAt });
    assert.deepEqual(result.error?.issues[0].path, ['dueAt']);
  });
}
