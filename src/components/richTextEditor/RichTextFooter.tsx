import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getRoot } from 'lexical';
import { useEffect, useState } from 'react';
import { countText } from '@/utils/countText';

export function RichTextFooter() {
  const [editor] = useLexicalComposerContext();
  const [text, setText] = useState(() => editor.read(() => $getRoot().getTextContent()));

  useEffect(() => editor.registerTextContentListener(setText), [editor]);

  const { characters, words } = countText(text);

  return (
    <div className="border-line flex h-9.25 shrink-0 items-center justify-center gap-2 border-t text-xs text-[#6a7282]">
      <span>{characters} characters</span>
      <span>|</span>
      <span>{words} words</span>
    </div>
  );
}
