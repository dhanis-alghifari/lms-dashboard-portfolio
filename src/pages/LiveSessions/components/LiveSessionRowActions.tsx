import { Icon } from '@/components/icons';
import { RowMenu } from '@/components/RowMenu';
import type { LiveSession } from '@/types/liveSession.types';

interface LiveSessionRowActionsProps {
  session: LiveSession;
  onEdit: (session: LiveSession) => void;
  onDelete: (session: LiveSession) => void;
}

export function LiveSessionRowActions({ session, onEdit, onDelete }: LiveSessionRowActionsProps) {
  return (
    <RowMenu itemName={session.title}>
      <RowMenu.Item icon={<Icon.Edit />} onSelect={() => onEdit(session)}>
        Edit
      </RowMenu.Item>
      <RowMenu.Item icon={<Icon.Trash />} isDanger onSelect={() => onDelete(session)}>
        Delete
      </RowMenu.Item>
    </RowMenu>
  );
}
