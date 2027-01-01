import { Toast as RadixToast } from 'radix-ui';
import { Link } from 'react-router';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import type { ToastVariant } from '@/hooks/useToast';

export interface ToastProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  /** An optional link to where the change can be seen. */
  action?: { label: string; to: string };
}

export function Toast({
  isOpen,
  onOpenChange,
  title,
  description,
  variant = 'success',
  duration = 4000,
  action,
}: ToastProps) {
  const isSuccess = variant === 'success';

  return (
    <RadixToast.Provider duration={duration}>
      <RadixToast.Root
        open={isOpen}
        onOpenChange={onOpenChange}
        className={cn(
          'border-line bg-surface text-foreground flex w-96 items-start justify-between gap-3 rounded-xl border p-4 shadow-2xl',
          'transition-all duration-300 ease-out',
          '-translate-y-4 scale-95 opacity-0',
          'data-[state=open]:translate-y-0 data-[state=open]:scale-100 data-[state=open]:opacity-100',
          'data-[state=closed]:-translate-y-4 data-[state=closed]:scale-95 data-[state=closed]:opacity-0',
          isSuccess ? 'border-success/30' : 'border-error/30'
        )}
      >
        <div className="flex flex-col gap-1">
          <RadixToast.Title
            className={cn('text-sm font-semibold', isSuccess ? 'text-success' : 'text-error')}
          >
            {title}
          </RadixToast.Title>

          {description && (
            <RadixToast.Description className="text-muted-foreground text-xs leading-relaxed">
              {description}
            </RadixToast.Description>
          )}

          {action && (
            <RadixToast.Action asChild altText={action.label}>
              <Link to={action.to} className="text-primary mt-1 w-fit text-sm underline">
                {action.label}
              </Link>
            </RadixToast.Action>
          )}
        </div>

        <RadixToast.Close asChild>
          <button
            type="button"
            aria-label="Close"
            className="text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
          >
            <Icon.Close className="size-4" />
          </button>
        </RadixToast.Close>
      </RadixToast.Root>

      <RadixToast.Viewport className="fixed top-5 left-1/2 z-50 flex w-96 max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col gap-2 outline-none" />
    </RadixToast.Provider>
  );
}
