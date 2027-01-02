import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import {
  LexicalTypeaheadMenuPlugin,
  MenuOption,
  useBasicTypeaheadTriggerMatch,
} from '@lexical/react/LexicalTypeaheadMenuPlugin';
import type { TextNode } from 'lexical';
import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils/cn';
import { $setBlockType, BLOCK_OPTIONS, type BlockType } from './blockOptions';

class BlockMenuOption extends MenuOption {
  value: BlockType;
  label: string;

  constructor(value: BlockType, label: string) {
    super(value);
    this.value = value;
    this.label = label;
  }
}

export function SlashMenu() {
  const [editor] = useLexicalComposerContext();
  const [query, setQuery] = useState('');
  const findTrigger = useBasicTypeaheadTriggerMatch('/', { minLength: 0 });

  const options = useMemo(
    () =>
      BLOCK_OPTIONS.filter(({ label }) => label.toLowerCase().includes(query.toLowerCase())).map(
        ({ value, label }) => new BlockMenuOption(value, label)
      ),
    [query]
  );

  const handleSelect = (
    option: BlockMenuOption,
    queryNode: TextNode | null,
    closeMenu: () => void
  ) => {
    editor.update(() => {
      queryNode?.remove();
      $setBlockType(option.value);
      closeMenu();
    });
  };

  return (
    <LexicalTypeaheadMenuPlugin
      options={options}
      onQueryChange={(text) => setQuery(text ?? '')}
      onSelectOption={handleSelect}
      triggerFn={findTrigger}
      menuRenderFn={(anchorRef, { selectedIndex, selectOptionAndCleanUp, setHighlightedIndex }) => {
        if (!anchorRef.current || options.length === 0) return null;
        return createPortal(
          <ul
            role="listbox"
            aria-label="Blocks"
            className="border-line bg-main text-foreground shadow-overlay absolute top-6 left-0 z-50 w-44 rounded-md border p-1"
          >
            {options.map((option, index) => (
              <li
                key={option.key}
                ref={option.setRefElement}
                role="option"
                aria-selected={selectedIndex === index}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectOptionAndCleanUp(option)}
                className={cn(
                  'cursor-pointer rounded px-3 py-1.5 text-sm',
                  selectedIndex === index && 'bg-line'
                )}
              >
                {option.label}
              </li>
            ))}
          </ul>,
          anchorRef.current
        );
      }}
    />
  );
}
