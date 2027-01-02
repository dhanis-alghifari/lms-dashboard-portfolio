import { $createCodeNode } from '@lexical/code-core';
import { $insertList, $removeList } from '@lexical/list';
import { $createHeadingNode } from '@lexical/rich-text';
import { $setBlocksType } from '@lexical/selection';
import { $createParagraphNode, $getSelection } from 'lexical';
import { Icon } from '@/components/icons';

export type BlockType = 'paragraph' | 'h3' | 'h4' | 'bullet' | 'number' | 'code';

export const BLOCK_OPTIONS: { value: BlockType; label: string; icon: typeof Icon.Paragraph }[] = [
  { value: 'paragraph', label: 'Paragraph', icon: Icon.Paragraph },
  { value: 'h3', label: 'Heading 3', icon: Icon.Heading },
  { value: 'h4', label: 'Heading 4', icon: Icon.Heading },
  { value: 'bullet', label: 'Bulleted List', icon: Icon.BulletList },
  { value: 'number', label: 'Numbered List', icon: Icon.NumberedList },
  { value: 'code', label: 'Code', icon: Icon.Code },
];

export function $setBlockType(type: BlockType) {
  if (type === 'bullet' || type === 'number') {
    $insertList(type);
    return;
  }
  $removeList();
  $setBlocksType($getSelection(), () => {
    if (type === 'code') return $createCodeNode();
    if (type === 'paragraph') return $createParagraphNode();
    return $createHeadingNode(type);
  });
}
