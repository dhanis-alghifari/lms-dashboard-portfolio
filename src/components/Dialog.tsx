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

export interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: string;
}

export function DialogContent({
  children,
  className,
  maxWidth = 'max-w-[500px]',
}: DialogContentProps) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />

      <RadixDialog.Content
        className={cn(
          'fixed top-1/2 left-1/2 z-50 w-full -translate-x-1/2 -translate-y-1/2',
          'border-line bg-main text-foreground rounded-xl border p-6 shadow-2xl',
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
  return <div className={cn('flex items-center justify-between pb-5', className)}>{children}</div>;
}

export interface DialogTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogTitle({ children, className }: DialogTitleProps) {
  return (
    <RadixDialog.Title className={cn('text-foreground text-lg font-semibold', className)}>
      {children}
    </RadixDialog.Title>
  );
}

export function DialogCloseButton() {
  return (
    <RadixDialog.Close asChild>
      <button
        type="button"
        className="text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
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
    <div className={cn('flex items-center justify-end gap-3 pt-3', className)}>{children}</div>
  );
}

Dialog.Content = DialogContent;
Dialog.Header = DialogHeader;
Dialog.Title = DialogTitle;
Dialog.Close = DialogCloseButton;
Dialog.Body = DialogBody;
Dialog.Footer = DialogFooter;
