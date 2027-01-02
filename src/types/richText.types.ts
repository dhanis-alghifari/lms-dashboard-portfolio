export interface RichTextSpan {
  text: string;
  isBold?: boolean;
  isItalic?: boolean;
  href?: string;
}
export type RichTextBlock =
  | { type: 'heading'; level: 3 | 4; spans: RichTextSpan[] }
  | { type: 'paragraph'; spans: RichTextSpan[] }
  | { type: 'list'; isOrdered: boolean; items: RichTextSpan[][] }
  | { type: 'code'; text: string }
  | { type: 'image'; src: string; alt: string };
