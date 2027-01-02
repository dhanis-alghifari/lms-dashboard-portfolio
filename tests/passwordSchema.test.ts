import assert from 'node:assert/strict';
import { test } from 'node:test';
import { passwordFormSchema } from '../src/pages/Settings/schema/password.schema.ts';

const valid = {
  currentPassword: 'old-secret',
  newPassword: ' new  ',
  confirmPassword: ' new  ',
};

test('accepts six characters and preserves spaces', () => {
  assert.deepEqual(passwordFormSchema.parse(valid), valid);
});

for (const field of Object.keys(valid)) {
  test(`requires ${field}`, () => {
    const result = passwordFormSchema.safeParse({ ...valid, [field]: '' });
    assert.ok(result.error?.issues.some((issue) => issue.path[0] === field));
  });
}

test('reports mismatched confirmation on confirmPassword', () => {
  const result = passwordFormSchema.safeParse({ ...valid, confirmPassword: 'new' });
  assert.deepEqual(result.error?.issues[0].path, ['confirmPassword']);
  assert.equal(result.error?.issues[0].message, 'Passwords do not match');
});

test('rejects a five-character password', () => {
  const result = passwordFormSchema.safeParse({
    ...valid,
    newPassword: 'short',
    confirmPassword: 'short',
  });
  assert.deepEqual(result.error?.issues[0].path, ['newPassword']);
});

test('rejects reuse of the current password', () => {
  const result = passwordFormSchema.safeParse({ ...valid, currentPassword: valid.newPassword });
  assert.deepEqual(result.error?.issues[0].path, ['newPassword']);
});
