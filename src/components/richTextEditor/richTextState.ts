import { $createCodeNode, $isCodeNode } from '@lexical/code-core';
import { $createLinkNode, $isLinkNode } from '@lexical/link';
import {
  $createListItemNode,
  $createListNode,
  $isListItemNode,
  $isListNode,
  type ListNode,
} from '@lexical/list';
import { $createHeadingNode, $isHeadingNode } from '@lexical/rich-text';
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  $isElementNode,
  $isTextNode,
  type LexicalNode,
} from 'lexical';
import type { RichTextBlock, RichTextSpan } from '@/types/richText.types';
import { parseRichText } from '@/utils/richText';
import { $isImageNode, ImageNode } from './ImageNode';

function $createSpanNode({ text, href, isBold, isItalic }: RichTextSpan) {
  const textNode = $createTextNode(text);
  if (isBold) textNode.toggleFormat('bold');
  if (isItalic) textNode.toggleFormat('italic');
  if (href) return $createLinkNode(href).append(textNode);
  return textNode;
}

function $createBlockNode(block: RichTextBlock) {
  switch (block.type) {
    case 'heading':
      return $createHeadingNode(block.level === 3 ? 'h3' : 'h4').append(
        ...block.spans.map($createSpanNode)
      );
    case 'paragraph':
      return $createParagraphNode().append(...block.spans.map($createSpanNode));
    case 'list':
      return $createListNode(block.isOrdered ? 'number' : 'bullet').append(
        ...block.items.map((item) => $createListItemNode().append(...item.map($createSpanNode)))
      );
    case 'code':
      return $createCodeNode().append($createTextNode(block.text));
    case 'image':
      return new ImageNode(block.src, block.alt);
  }
}

export function $loadRichText(source: string) {
  const blocks = parseRichText(source).map($createBlockNode);
  $getRoot()
    .clear()
    .append(...(blocks.length ? blocks : [$createParagraphNode()]));
}

function $writeInline(node: LexicalNode): string {
  if ($isTextNode(node)) {
    const text = node.getTextContent();
    if (!text.trim()) return text;
    if (node.hasFormat('bold')) return `**${text}**`;
    if (node.hasFormat('italic')) return `*${text}*`;
    return text;
  }
  if ($isLinkNode(node) && node.getURL().startsWith('https://')) {
    return `[${node.getTextContent()}](${node.getURL()})`;
  }
  if ($isElementNode(node)) return node.getChildren().map($writeInline).join('');
  return node.getTextContent();
}

function $writeList(list: ListNode): string[] {
  const isOrdered = list.getListType() === 'number';
  return list
    .getChildren()
    .filter($isListItemNode)
    .flatMap((item) => {
      const nestedList = item.getChildren().find($isListNode);
      if (nestedList) return $writeList(nestedList);
      const marker = isOrdered ? `${item.getValue()}.` : '-';
      return `${marker} ${$writeInline(item)}`;
    });
}

function $writeBlock(node: LexicalNode) {
  if ($isImageNode(node)) return `![${node.getAlt()}](${node.getSource()})`;
  if ($isCodeNode(node)) return `\`\`\`\n${node.getTextContent()}\n\`\`\``;
  if ($isListNode(node)) return $writeList(node).join('\n');
  const text = $writeInline(node);
  if (!text.trim()) return '';
  if ($isHeadingNode(node)) {
    const isMainHeading = ['h1', 'h2', 'h3'].includes(node.getTag());
    return `${isMainHeading ? '###' : '####'} ${text}`;
  }
  return text;
}

export function $readRichText() {
  return $getRoot().getChildren().map($writeBlock).filter(Boolean).join('\n\n');
}
