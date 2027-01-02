import { useMemo } from 'react';
import type { RichTextSpan } from '@/types/richText.types';
import { cn } from '@/utils/cn';
import { parseRichText } from '@/utils/richText';

function renderSpans(spans: RichTextSpan[]) {
  return spans.map(({ text, href, isBold, isItalic }, index) => {
    if (href) {
      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-white underline"
        >
          {text}
        </a>
      );
    }
    if (isBold) return <strong key={index}>{text}</strong>;
    if (isItalic) return <em key={index}>{text}</em>;
    return text;
  });
}

interface RichTextProps {
  source: string;
  variant?: 'article' | 'profile';
}

export function RichText({ source, variant = 'article' }: RichTextProps) {
  const blocks = useMemo(() => parseRichText(source), [source]);
  if (!blocks.length) return null;

  const blockSpacing = variant === 'profile' ? 'mt-5' : 'mt-2';

  return (
    <div
      className={cn(
        'max-w-full min-w-0 wrap-anywhere [&>:first-child]:mt-0',
        variant === 'profile'
          ? 'text-muted-foreground text-justify text-sm leading-5'
          : 'text-base leading-7 text-gray-300'
      )}
    >
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            const Heading = block.level === 3 ? 'h3' : 'h4';
            return (
              <Heading
                key={index}
                className={cn(
                  'mt-4 font-semibold text-white',
                  block.level === 3 ? 'text-xl' : 'text-base'
                )}
              >
                {renderSpans(block.spans)}
              </Heading>
            );
          }
          case 'paragraph':
            return (
              <p key={index} className={blockSpacing}>
                {renderSpans(block.spans)}
              </p>
            );
          case 'list': {
            const List = block.isOrdered ? 'ol' : 'ul';
            return (
              <List
                key={index}
                className={cn('mt-5 pl-6.5', block.isOrdered ? 'list-decimal' : 'list-disc')}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderSpans(item)}</li>
                ))}
              </List>
            );
          }
          case 'code':
            return (
              <pre
                key={index}
                className="mt-4 max-w-full overflow-x-auto rounded-md bg-black/50 text-sm leading-6"
              >
                <code className="font-[family-name:Menlo,monospace]">{block.text}</code>
              </pre>
            );
          case 'image':
            return (
              <img
                key={index}
                className={cn(
                  'h-auto max-w-full',
                  variant === 'profile' && 'max-h-123 w-auto max-w-[min(100%,500px)]',
                  blockSpacing
                )}
                src={block.src}
                alt={block.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            );
        }
      })}
    </div>
  );
}
