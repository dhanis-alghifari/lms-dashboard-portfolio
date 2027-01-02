import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countText } from '../src/utils/countText.ts';

test('an empty text has no characters or words', () => {
  assert.deepEqual(countText(''), { characters: 0, words: 0 });
});

test('line breaks separate words but are not counted as characters', () => {
  assert.deepEqual(countText('Hello there\n\nworld'), { characters: 16, words: 3 });
});
