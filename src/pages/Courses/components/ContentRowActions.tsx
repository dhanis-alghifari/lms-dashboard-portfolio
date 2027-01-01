import { Icon } from '@/components/icons';
import { RowMenu } from '@/components/RowMenu';

interface ContentRowActionsProps {
  itemName: string;
  position: number;
  total: number;
  onEdit: () => void;
  onMove: (toPosition: number) => void;
  onDelete: () => void;
}

export function ContentRowActions({
  itemName,
  position,
  total,
  onEdit,
  onMove,
  onDelete,
}: ContentRowActionsProps) {
  return (
    <RowMenu itemName={itemName}>
      <RowMenu.Item icon={<Icon.Edit />} onSelect={onEdit}>
        Edit
      </RowMenu.Item>
      <RowMenu.Item
        icon={<Icon.ArrowUp />}
        disabled={position === 1}
        onSelect={() => onMove(position - 1)}
      >
        Move up
      </RowMenu.Item>
      {/* The last position comes from the total, not from the rows on the current page. */}
      <RowMenu.Item
        icon={<Icon.ArrowDown />}
        disabled={position >= total}
        onSelect={() => onMove(position + 1)}
      >
        Move down
      </RowMenu.Item>
      <RowMenu.Item icon={<Icon.Trash />} isDanger onSelect={onDelete}>
        Delete
      </RowMenu.Item>
    </RowMenu>
  );
}
