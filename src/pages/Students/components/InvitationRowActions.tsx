import { DropdownMenu } from 'radix-ui';
import { Icon } from '@/components/icons';
import type { StudentInvitationItem } from '../types/students.types';

interface InvitationRowActionsProps {
  invitation: StudentInvitationItem;
  onDelete: (invitation: StudentInvitationItem) => void;
}

export function InvitationRowActions({ invitation, onDelete }: InvitationRowActionsProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Actions for ${invitation.email}`}
          className="text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
        >
          <Icon.More className="size-4" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          className="border-line bg-main text-foreground z-50 min-w-40 overflow-hidden rounded-lg border p-1 shadow-md"
        >
          <DropdownMenu.Item
            onClick={() => onDelete(invitation)}
            className="hover:bg-line text-error flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors outline-none"
          >
            <Icon.Close className="size-4" />
            <span>Delete Invitation</span>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
