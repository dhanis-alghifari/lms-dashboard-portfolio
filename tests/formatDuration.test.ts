import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { formatDuration, formatModuleCount } from '../src/utils/formatDuration.ts';

describe('formatDuration', () => {
  test('positive: shows the two largest units', () => {
    assert.equal(formatDuration(45), '45s');
    assert.equal(formatDuration(125), '2m 5s');
    assert.equal(formatDuration(3725), '1h 2m');
  });

  test('negative: an unknown duration shows a dash', () => {
    assert.equal(formatDuration(null), '-');
  });

  test('edge: changes unit exactly at a minute and an hour', () => {
    assert.equal(formatDuration(0), '0s');
    assert.equal(formatDuration(59), '59s');
    assert.equal(formatDuration(60), '1m 0s');
    assert.equal(formatDuration(3599), '59m 59s');
    assert.equal(formatDuration(3600), '1h 0m');
  });

  test('edge: rounding never shows 60 seconds', () => {
    assert.equal(formatDuration(59.6), '1m 0s');
    assert.equal(formatDuration(119.7), '2m 0s');
    assert.equal(formatDuration(3599.5), '1h 0m');
  });
});

describe('formatModuleCount', () => {
  test('positive: several modules are plural', () => {
    assert.equal(formatModuleCount(2), '2 modules');
  });

  test('edge: one is singular and zero is plural', () => {
    assert.equal(formatModuleCount(1), '1 module');
    assert.equal(formatModuleCount(0), '0 modules');
  });
});
