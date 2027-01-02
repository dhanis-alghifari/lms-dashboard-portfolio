import { useRef } from 'react';
import { Dialog as RadixDialog } from 'radix-ui';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/icons';

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      {children}
    </RadixDialog.Root>
  );
}

// Dialogs are opened from state, so Radix has no trigger to return focus to. A menu item is gone
// by the time its dialog closes, so focus goes back to the button that labels the menu.
function findDialogOpener() {
  const active = document.activeElement;
  const menuButtonId = active?.closest('[role="menu"]')?.getAttribute('aria-labelledby');
  const opener = menuButtonId ? document.getElementById(menuButtonId) : active;
  return opener instanceof HTMLElement ? opener : null;
}

export interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: string;
}

export function DialogContent({ children, className, maxWidth = 'max-w-xl' }: DialogContentProps) {
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/30 backdrop-blur-md" />

      <RadixDialog.Content
        onOpenAutoFocus={() => {
          openerRef.current = findDialogOpener();
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          openerRef.current?.focus();
        }}
        className={cn(
          'fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-full -translate-x-1/2 -translate-y-1/2 overflow-y-auto',
          'border-line bg-main text-foreground rounded-lg border p-6 shadow-lg',
          maxWidth,
          className
        )}
      >
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

export interface DialogHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogHeader({ children, className }: DialogHeaderProps) {
  return <div className={cn('pr-8 pb-7.5', className)}>{children}</div>;
}

export interface DialogTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogTitle({ children, className }: DialogTitleProps) {
  return (
    <RadixDialog.Title
      className={cn(
        'text-foreground text-lg leading-4.5 font-semibold tracking-[-0.45px]',
        className
      )}
    >
      {children}
    </RadixDialog.Title>
  );
}

export function DialogDescription({ children, className }: DialogTitleProps) {
  return (
    <RadixDialog.Description
      className={cn('text-muted-foreground -mt-6.5 pb-7.5 text-sm', className)}
    >
      {children}
    </RadixDialog.Description>
  );
}

export function DialogCloseButton({ className }: { className?: string }) {
  return (
    <RadixDialog.Close asChild>
      <button
        type="button"
        aria-label="Close"
        className={cn(
          'absolute top-3.5 right-3.5 inline-flex size-7 cursor-pointer items-center justify-center rounded-md',
          'hover:bg-line focus-visible:outline-primary opacity-60 transition hover:opacity-100 focus-visible:outline-2',
          className
        )}
      >
        <Icon.Close className="size-4" />
      </button>
    </RadixDialog.Close>
  );
}

export interface DialogBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogBody({ children, className }: DialogBodyProps) {
  return <div className={cn('flex flex-col gap-4', className)}>{children}</div>;
}

export interface DialogFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogFooter({ children, className }: DialogFooterProps) {
  return (
    <div className={cn('flex items-center justify-end gap-2.5 pt-5', className)}>{children}</div>
  );
}

Dialog.Content = DialogContent;
Dialog.Header = DialogHeader;
Dialog.Title = DialogTitle;
Dialog.Description = DialogDescription;
Dialog.Close = DialogCloseButton;
Dialog.Body = DialogBody;
Dialog.Footer = DialogFooter;
