import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getYouTubeId, toYouTubeWatchUrl } from '../src/utils/youtube.ts';

const ID = 'dQw4w9WgXcQ';

test('every common link to one video is accepted', () => {
  for (const link of [
    `https://www.youtube.com/watch?v=${ID}`,
    `https://youtube.com/watch?list=abc&v=${ID}`,
    `https://m.youtube.com/watch?v=${ID}`,
    `https://youtu.be/${ID}?t=30`,
    `https://www.youtube.com/shorts/${ID}`,
    `  https://www.youtube.com/embed/${ID}  `,
  ]) {
    assert.equal(getYouTubeId(link), ID, link);
  }
  assert.equal(
    toYouTubeWatchUrl(`https://youtu.be/${ID}`),
    `https://www.youtube.com/watch?v=${ID}`
  );
});

test('other links and unsafe values are refused', () => {
  for (const link of [
    '',
    'not a link',
    ID,
    `http://www.youtube.com/watch?v=${ID}`,
    `https://youtube.com.example.com/watch?v=${ID}`,
    `https://example.com/watch?v=${ID}`,
    'https://www.youtube.com/playlist?list=abc',
    'https://www.youtube.com/watch?v=short',
    'javascript:alert(1)',
  ]) {
    assert.equal(getYouTubeId(link), null, link);
  }
});
