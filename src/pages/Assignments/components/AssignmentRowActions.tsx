import { DropdownMenu } from 'radix-ui';
import { Link } from 'react-router';
import { Icon } from '@/components/icons';
import { RowMenu } from '@/components/RowMenu';
import type { AssignmentListItem } from '@/types/assignment.types';

const linkClass =
  'data-highlighted:bg-line flex h-8 items-center gap-2 rounded-md px-2 text-sm outline-none';

interface AssignmentRowActionsProps {
  assignment: AssignmentListItem;
  onDelete: (assignment: AssignmentListItem) => void;
}

export function AssignmentRowActions({ assignment, onDelete }: AssignmentRowActionsProps) {
  const path = `/assignments/${assignment.id}`;

  return (
    <RowMenu itemName={assignment.title}>
      <DropdownMenu.Item asChild>
        <Link className={linkClass} to={path}>
          <Icon.EyeOpen className="size-4 opacity-60" /> View
        </Link>
      </DropdownMenu.Item>
      <DropdownMenu.Item asChild>
        <Link className={linkClass} to={`${path}/edit`}>
          <Icon.Edit className="opacity-60" /> Edit
        </Link>
      </DropdownMenu.Item>
      <RowMenu.Item icon={<Icon.Trash />} isDanger onSelect={() => onDelete(assignment)}>
        Delete
      </RowMenu.Item>
    </RowMenu>
  );
}
