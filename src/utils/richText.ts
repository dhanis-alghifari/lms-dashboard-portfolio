import type { RichTextBlock, RichTextSpan } from '../types/richText.types.ts';

function isSecureUrl(url: string) {
  return url.startsWith('https://') && URL.canParse(url);
}

function isSafeImage(source: string) {
  return isSecureUrl(source) || /^(\/\w|data:image\/(png|jpeg|webp);base64,)/.test(source);
}

function parseSpans(line: string) {
  const spans: RichTextSpan[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\((https:\/\/[^\s)]*)\)/g;
  let start = 0;

  for (const match of line.matchAll(pattern)) {
    const [markup, bold, italic, label, href] = match;
    if (href && (!isSecureUrl(href) || line[match.index - 1] === '!')) continue;

    if (match.index > start) spans.push({ text: line.slice(start, match.index) });
    if (bold) spans.push({ text: bold, isBold: true });
    if (italic) spans.push({ text: italic, isItalic: true });
    if (href) spans.push({ text: label, href });
    start = match.index + markup.length;
  }

  if (start < line.length) spans.push({ text: line.slice(start) });
  return spans;
}

export function parseRichText(source: string): RichTextBlock[] {
  const blocks: RichTextBlock[] = [];
  const lines = source.split(/\r?\n/);

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trim();
    if (!line) continue;

    if (line.startsWith('```')) {
      const start = ++index;
      while (index < lines.length && lines[index].trim() !== '```') index++;
      blocks.push({ type: 'code', text: lines.slice(start, index).join('\n') });
      continue;
    }

    const heading = line.match(/^(#{3,4})\s+(.+)$/);
    if (heading) {
      blocks.push({
        type: 'heading',
        level: heading[1].length === 3 ? 3 : 4,
        spans: parseSpans(heading[2]),
      });
      continue;
    }

    const item = line.match(/^(-|\d+\.)\s+(.+)$/);
    if (item) {
      const isOrdered = item[1] !== '-';
      const previous = blocks.at(-1);
      const spans = parseSpans(item[2]);
      if (
        previous?.type === 'list' &&
        previous.isOrdered === isOrdered &&
        lines[index - 1].trim()
      ) {
        previous.items.push(spans);
      } else {
        blocks.push({ type: 'list', isOrdered, items: [spans] });
      }
      continue;
    }

    const image = line.match(/^!\[([^\]]*)\]\((\S+)\)$/);
    if (image && isSafeImage(image[2])) {
      blocks.push({ type: 'image', alt: image[1], src: image[2] });
      continue;
    }

    blocks.push({ type: 'paragraph', spans: parseSpans(line) });
  }

  return blocks;
}
