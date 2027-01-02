import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseRichText } from '../src/utils/richText.ts';

test('headings keep their levels', () => {
  assert.deepEqual(parseRichText('### Title\n#### Part'), [
    { type: 'heading', level: 3, spans: [{ text: 'Title' }] },
    { type: 'heading', level: 4, spans: [{ text: 'Part' }] },
  ]);
});

test('paragraphs support emphasis and secure links', () => {
  assert.deepEqual(parseRichText('Text\n\n**Bold** *italic* [link](https://example.org)'), [
    { type: 'paragraph', spans: [{ text: 'Text' }] },
    {
      type: 'paragraph',
      spans: [
        { text: 'Bold', isBold: true },
        { text: ' ' },
        { text: 'italic', isItalic: true },
        { text: ' ' },
        { text: 'link', href: 'https://example.org' },
      ],
    },
  ]);
});

test('lists split when numbering starts', () => {
  assert.deepEqual(parseRichText('- A\n- B\n1. C'), [
    { type: 'list', isOrdered: false, items: [[{ text: 'A' }], [{ text: 'B' }]] },
    { type: 'list', isOrdered: true, items: [[{ text: 'C' }]] },
  ]);
});

test('code preserves spaces and literal markup', () => {
  assert.deepEqual(parseRichText('```js\n  **a**\n\n  b\n```'), [
    { type: 'code', text: '  **a**\n\n  b' },
  ]);
});

test('images have alt text', () => {
  assert.deepEqual(parseRichText('![Map](https://example.org/map.png)'), [
    { type: 'image', alt: 'Map', src: 'https://example.org/map.png' },
  ]);
});

test('unsafe links and images remain plain text', () => {
  for (const text of ['[x](javascript:alert(1))', '![x](http://example.org)', '[x](https://)']) {
    assert.deepEqual(parseRichText(text), [{ type: 'paragraph', spans: [{ text }] }]);
  }
});

test('images accept uploaded pictures and reject other data links', () => {
  const upload = 'data:image/png;base64,iVBORw0KGgo=';
  assert.deepEqual(parseRichText(`![Chart](${upload})`), [
    { type: 'image', alt: 'Chart', src: upload },
  ]);
  const script = '![Chart](data:text/html;base64,PGI+)';
  assert.deepEqual(parseRichText(script), [{ type: 'paragraph', spans: [{ text: script }] }]);
});

test('images accept bundled assets and reject protocol-relative URLs', () => {
  assert.deepEqual(parseRichText('![Desk](/assets/desk.webp)'), [
    { type: 'image', alt: 'Desk', src: '/assets/desk.webp' },
  ]);
  const text = '![Desk](//example.org/a.png)';
  assert.deepEqual(parseRichText(text), [{ type: 'paragraph', spans: [{ text }] }]);
});
