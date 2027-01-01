import { DropdownMenu } from 'radix-ui';
import { Icon } from '@/components/icons';
import type { StudentListItem } from '../types/students.types';

interface StudentRowActionsProps {
  student: StudentListItem;
  onViewProfile: (student: StudentListItem) => void;
}

export function StudentRowActions({ student, onViewProfile }: StudentRowActionsProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Actions for ${student.name}`}
          className="text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
        >
          <Icon.More className="size-4" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          className="border-line bg-main text-foreground z-50 min-w-40 rounded-md border p-2 shadow-md"
        >
          <DropdownMenu.Item
            onSelect={() => onViewProfile(student)}
            className="data-highlighted:bg-line flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none"
          >
            <Icon.User className="size-4 opacity-60" />
            View Profile
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
