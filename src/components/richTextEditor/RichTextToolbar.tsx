import { $isCodeNode } from '@lexical/code-core';
import { $createLinkNode } from '@lexical/link';
import { $isListNode } from '@lexical/list';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $isHeadingNode } from '@lexical/rich-text';
import {
  $createTextNode,
  $getSelection,
  $insertNodes,
  $isRangeSelection,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_LOW,
  FORMAT_TEXT_COMMAND,
  REDO_COMMAND,
  UNDO_COMMAND,
} from 'lexical';
import { DropdownMenu, Toolbar } from 'radix-ui';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { ACCEPTED_IMAGE_TYPES, readImageFile } from '@/utils/imageFile';
import { $setBlockType, BLOCK_OPTIONS, type BlockType } from './blockOptions';
import { ImageNode } from './ImageNode';
import { LinkDialog, type LinkFormData } from './LinkDialog';

const BUTTON_STYLES =
  'border-line bg-main hover:bg-line focus-visible:border-primary flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-md border text-[13px] transition-colors outline-none disabled:pointer-events-none disabled:opacity-60';
const ICON_BUTTON_STYLES = cn(BUTTON_STYLES, 'w-8 disabled:[&_svg]:opacity-60');
const MENU_STYLES =
  'border-line bg-main text-foreground shadow-overlay z-50 min-w-44 rounded-md border p-1';
const MENU_ITEM_STYLES =
  'data-highlighted:bg-line flex cursor-pointer items-center gap-2 rounded px-3 py-1.5 text-sm outline-none';

interface SelectionFormat {
  blockType: BlockType;
  isBold: boolean;
  isItalic: boolean;
}

const INITIAL_FORMAT: SelectionFormat = { blockType: 'paragraph', isBold: false, isItalic: false };

function $readBlockType(): BlockType {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) return 'paragraph';
  const block = selection.anchor.getNode().getTopLevelElement();
  if ($isCodeNode(block)) return 'code';
  if ($isListNode(block)) return block.getListType() === 'number' ? 'number' : 'bullet';
  if ($isHeadingNode(block)) return block.getTag() === 'h3' ? 'h3' : 'h4';
  return 'paragraph';
}

function $readSelectionFormat(): SelectionFormat {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) return INITIAL_FORMAT;
  return {
    blockType: $readBlockType(),
    isBold: selection.hasFormat('bold'),
    isItalic: selection.hasFormat('italic'),
  };
}

export function RichTextToolbar() {
  const [editor] = useLexicalComposerContext();
  const [format, setFormat] = useState(INITIAL_FORMAT);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [linkText, setLinkText] = useState<string | null>(null);
  const [imageError, setImageError] = useState('');
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const removeListeners = [
      editor.registerUpdateListener(({ editorState }) =>
        setFormat(editorState.read($readSelectionFormat))
      ),
      editor.registerCommand(
        CAN_UNDO_COMMAND,
        (isAvailable) => {
          setCanUndo(isAvailable);
          return false;
        },
        COMMAND_PRIORITY_LOW
      ),
      editor.registerCommand(
        CAN_REDO_COMMAND,
        (isAvailable) => {
          setCanRedo(isAvailable);
          return false;
        },
        COMMAND_PRIORITY_LOW
      ),
    ];
    return () => removeListeners.forEach((removeListener) => removeListener());
  }, [editor]);

  const activeBlock = BLOCK_OPTIONS.find(({ value }) => value === format.blockType);

  const handleOpenLink = () => {
    setLinkText(editor.read(() => $getSelection()?.getTextContent() ?? ''));
  };

  const handleInsertLink = ({ text, url }: LinkFormData) => {
    setLinkText(null);
    editor.update(() => {
      $insertNodes([$createLinkNode(url).append($createTextNode(text))]);
    });
  };

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const source = await readImageFile(file);
      setImageError('');
      editor.update(() => {
        $insertNodes([new ImageNode(source, file.name.replace(/\.\w+$/, ''))]);
      });
    } catch (error) {
      setImageError(error instanceof Error ? error.message : 'The image could not be read.');
    }
  };

  return (
    <div className="border-line shrink-0 border-b">
      <Toolbar.Root
        aria-label="Text formatting"
        className="flex min-h-10 flex-wrap items-center gap-2 p-1"
      >
        <div className="flex gap-1">
          <Toolbar.Button
            type="button"
            aria-label="Undo"
            disabled={!canUndo}
            onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
            className={ICON_BUTTON_STYLES}
          >
            <Icon.Undo />
          </Toolbar.Button>
          <Toolbar.Button
            type="button"
            aria-label="Redo"
            disabled={!canRedo}
            onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
            className={ICON_BUTTON_STYLES}
          >
            <Icon.Redo />
          </Toolbar.Button>
        </div>
        <Toolbar.Separator className="bg-line h-7 w-px" />
        <DropdownMenu.Root>
          <Toolbar.Button asChild>
            <DropdownMenu.Trigger
              aria-label={`Block type: ${activeBlock?.label}`}
              className={cn(BUTTON_STYLES, 'gap-1 px-3')}
            >
              {activeBlock && <activeBlock.icon />}
              {activeBlock?.label}
              <Icon.ChevronDown className="opacity-60" />
            </DropdownMenu.Trigger>
          </Toolbar.Button>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="start"
              sideOffset={4}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                editor.focus();
              }}
              className={MENU_STYLES}
            >
              {BLOCK_OPTIONS.map((option) => (
                <DropdownMenu.Item
                  key={option.value}
                  onSelect={() => editor.update(() => $setBlockType(option.value))}
                  className={MENU_ITEM_STYLES}
                >
                  <option.icon />
                  {option.label}
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
        <div className="flex gap-1">
          <Toolbar.Button
            type="button"
            aria-label="Bold"
            aria-pressed={format.isBold}
            onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')}
            className={cn(ICON_BUTTON_STYLES, format.isBold && 'bg-surface')}
          >
            <Icon.Bold />
          </Toolbar.Button>
          <Toolbar.Button
            type="button"
            aria-label="Italic"
            aria-pressed={format.isItalic}
            onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')}
            className={cn(ICON_BUTTON_STYLES, format.isItalic && 'bg-surface')}
          >
            <Icon.Italic />
          </Toolbar.Button>
        </div>
        <Toolbar.Separator className="bg-line h-7 w-px" />
        <DropdownMenu.Root>
          <Toolbar.Button asChild>
            <DropdownMenu.Trigger className={cn(BUTTON_STYLES, 'text-muted-foreground gap-1 px-3')}>
              <Icon.Plus />
              Insert
              <Icon.ChevronDown className="opacity-60" />
            </DropdownMenu.Trigger>
          </Toolbar.Button>
          <DropdownMenu.Portal>
            <DropdownMenu.Content align="start" sideOffset={4} className={MENU_STYLES}>
              <DropdownMenu.Item onSelect={handleOpenLink} className={MENU_ITEM_STYLES}>
                <Icon.Link />
                Link
              </DropdownMenu.Item>
              <DropdownMenu.Item
                onSelect={() => imageInputRef.current?.click()}
                className={MENU_ITEM_STYLES}
              >
                <Icon.Image />
                Image
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </Toolbar.Root>
      <input
        ref={imageInputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        aria-label="Insert image"
        onChange={handleImageChange}
        className="hidden"
      />
      {imageError && <p className="text-error px-3 pb-2 text-xs">{imageError}</p>}
      {linkText !== null && (
        <LinkDialog
          defaultText={linkText}
          onInsert={handleInsertLink}
          onClose={() => setLinkText(null)}
        />
      )}
    </div>
  );
}
