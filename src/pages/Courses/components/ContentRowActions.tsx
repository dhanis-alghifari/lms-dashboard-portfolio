import { DropdownMenu } from 'radix-ui';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';

interface ContentRowActionsProps {
  itemName: string;
  position: number;
  total: number;
  onEdit: () => void;
  onMove: (toPosition: number) => void;
  onDelete: () => void;
}

const ITEM_STYLES =
  'data-highlighted:bg-line flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none data-disabled:pointer-events-none data-disabled:opacity-40';

export function ContentRowActions({
  itemName,
  position,
  total,
  onEdit,
  onMove,
  onDelete,
}: ContentRowActionsProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Actions for ${itemName}`}
          className="text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
        >
          <Icon.More className="size-4" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          className="border-line bg-main text-foreground z-50 flex min-w-40 flex-col gap-0.5 rounded-md border p-2 shadow-md"
        >
          <DropdownMenu.Item className={ITEM_STYLES} onSelect={onEdit}>
            <Icon.Assignments className="size-4" />
            Edit
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className={ITEM_STYLES}
            disabled={position === 1}
            onSelect={() => onMove(position - 1)}
          >
            <Icon.ArrowUp className="opacity-60" />
            Move up
          </DropdownMenu.Item>
          {/* The last position comes from the total, not from the rows on the current page. */}
          <DropdownMenu.Item
            className={ITEM_STYLES}
            disabled={position >= total}
            onSelect={() => onMove(position + 1)}
          >
            <Icon.ArrowDown className="opacity-60" />
            Move down
          </DropdownMenu.Item>
          <DropdownMenu.Item className={cn(ITEM_STYLES, 'text-error')} onSelect={onDelete}>
            <Icon.Trash />
            Delete
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
