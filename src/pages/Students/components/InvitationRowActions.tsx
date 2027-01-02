import { Icon } from '@/components/icons';
import { RowMenu } from '@/components/RowMenu';
import type { StudentInvitationItem } from '../types/students.types';

interface InvitationRowActionsProps {
  invitation: StudentInvitationItem;
  onRevoke: (invitation: StudentInvitationItem) => void;
}

export function InvitationRowActions({ invitation, onRevoke }: InvitationRowActionsProps) {
  return (
    <RowMenu itemName={invitation.email}>
      <RowMenu.Item icon={<Icon.Close />} isDanger onSelect={() => onRevoke(invitation)}>
        Revoke Invitation
      </RowMenu.Item>
    </RowMenu>
  );
}
