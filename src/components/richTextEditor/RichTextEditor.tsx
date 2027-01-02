import { CodeNode } from '@lexical/code-core';
import { LinkNode } from '@lexical/link';
import { ListItemNode, ListNode } from '@lexical/list';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { HeadingNode } from '@lexical/rich-text';
import { FormField } from '@/components/form/FormField';
import { getFieldMessageId } from '@/components/form/formField.utils';
import { useId } from 'react';
import { cn } from '@/utils/cn';
import { ImageNode } from './ImageNode';
import { $loadRichText, $readRichText } from './richTextState';
import { RichTextFooter } from './RichTextFooter';
import { RichTextToolbar } from './RichTextToolbar';
import { SlashMenu } from './SlashMenu';

const EDITOR_THEME = {
  heading: { h3: 'mt-4 text-xl font-semibold', h4: 'mt-4 text-base font-semibold' },
  paragraph: 'mt-2',
  list: { ul: 'mt-5 list-disc pl-6.5', ol: 'mt-5 list-decimal pl-6.5' },
  link: 'font-medium underline',
  code: 'mt-4 block rounded-md p-4 bg-black/50 font-[family-name:Menlo,monospace] text-sm leading-6',
  image: 'mt-2',
  text: { bold: 'font-bold', italic: 'italic' },
};

interface RichTextEditorProps {
  label: string;
  defaultValue: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

export function RichTextEditor({
  label,
  defaultValue,
  onChange,
  error,
  className,
  children,
}: RichTextEditorProps) {
  const id = useId();

  return (
    <FormField id={id} label={label} error={error}>
      <LexicalComposer
        initialConfig={{
          namespace: label,
          nodes: [HeadingNode, ListNode, ListItemNode, LinkNode, CodeNode, ImageNode],
          theme: EDITOR_THEME,
          editorState: () => $loadRichText(defaultValue),
          onError: (editorError) => {
            throw editorError;
          },
        }}
      >
        <div
          role="group"
          aria-label={`${label} editor`}
          aria-describedby={error ? getFieldMessageId(id) : undefined}
          className={cn(
            'border-input bg-main focus-within:border-primary flex min-w-0 flex-col rounded-lg border transition-colors',
            error && 'border-error',
            className
          )}
        >
          {children}
        </div>
        <HistoryPlugin />
        <ListPlugin />
        <LinkPlugin />
        <SlashMenu />
        <OnChangePlugin
          ignoreSelectionChange
          onChange={(editorState) => onChange(editorState.read($readRichText))}
        />
      </LexicalComposer>
    </FormField>
  );
}

interface RichTextContentProps {
  label: string;
  placeholder: string;
  className?: string;
}

function RichTextContent({ label, placeholder, className }: RichTextContentProps) {
  return (
    <div className="relative min-h-0 flex-1 overflow-y-auto">
      <RichTextPlugin
        contentEditable={
          <ContentEditable
            aria-label={label}
            aria-placeholder={placeholder}
            placeholder={
              <p
                className={cn(
                  'text-muted-foreground pointer-events-none absolute inset-x-0 top-0',
                  className
                )}
              >
                {placeholder}
              </p>
            }
            className={cn(
              'min-h-full text-base leading-6 wrap-anywhere outline-none [&>:first-child]:mt-0',
              className
            )}
          />
        }
        ErrorBoundary={LexicalErrorBoundary}
      />
    </div>
  );
}

RichTextEditor.Toolbar = RichTextToolbar;
RichTextEditor.Content = RichTextContent;
RichTextEditor.Footer = RichTextFooter;
