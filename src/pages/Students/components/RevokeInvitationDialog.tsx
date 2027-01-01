import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useRevokeInvitation } from '../hooks/useStudents';
import type { StudentInvitationItem } from '../types/students.types';

interface RevokeInvitationDialogProps {
  invitation: StudentInvitationItem | null;
  onClose: () => void;
  onRevokeSuccess?: (email: string) => void;
}

// Rendered by the page, not the row: the row unmounts once its invitation is revoked.
export function RevokeInvitationDialog({
  invitation,
  onClose,
  onRevokeSuccess,
}: RevokeInvitationDialogProps) {
  const revokeMutation = useRevokeInvitation();

  const handleClose = () => {
    if (revokeMutation.isPending) return;
    revokeMutation.reset();
    onClose();
  };

  const handleRevoke = () => {
    if (!invitation || revokeMutation.isPending) return;
    revokeMutation.mutate(invitation.id, {
      onSuccess: () => {
        onClose();
        onRevokeSuccess?.(invitation.email);
      },
    });
  };

  return (
    <ConfirmDialog
      isOpen={invitation !== null}
      title="Revoke Invitation"
      description={`Revoke the pending invitation for ${invitation?.email}?`}
      confirmLabel="Revoke"
      isPending={revokeMutation.isPending}
      error={revokeMutation.error}
      onConfirm={handleRevoke}
      onClose={handleClose}
    />
  );
}
