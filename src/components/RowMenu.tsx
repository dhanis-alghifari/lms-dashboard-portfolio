import { DropdownMenu } from 'radix-ui';
import { cn } from '@/utils/cn';
import { Icon } from './icons';

interface RowMenuProps {
  /** What the row is about. Screen readers hear it with the button. */
  itemName: string;
  children: React.ReactNode;
}

/** The three-dot button at the end of a table row, with the actions of that row. */
export function RowMenu({ itemName, children }: RowMenuProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Actions for ${itemName}`}
          className="text-muted-foreground hover:text-foreground hover:bg-line data-[state=open]:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md align-middle transition-colors"
        >
          <Icon.More />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          className="border-line bg-main text-foreground shadow-overlay z-50 flex min-w-38 flex-col gap-0.5 rounded-md border p-2"
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

interface RowMenuItemProps {
  icon: React.ReactNode;
  children: React.ReactNode;
  isDanger?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export function RowMenuItem({ icon, children, isDanger, disabled, onSelect }: RowMenuItemProps) {
  return (
    <DropdownMenu.Item
      disabled={disabled}
      onSelect={onSelect}
      className={cn(
        'data-highlighted:bg-line flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-sm outline-none',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        isDanger && 'text-danger'
      )}
    >
      <span className="opacity-60">{icon}</span>
      {children}
    </DropdownMenu.Item>
  );
}

RowMenu.Item = RowMenuItem;
