import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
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
    <Dialog open={invitation !== null} onOpenChange={handleClose}>
      <Dialog.Content maxWidth="max-w-[420px]">
        <Dialog.Header>
          <Dialog.Title>Revoke Invitation</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>

        <Dialog.Body>
          <p className="text-foreground text-sm">
            Revoke the pending invitation for {invitation?.email}?
          </p>
          {revokeMutation.isError && (
            <p className="text-error text-xs">{revokeMutation.error.message}</p>
          )}
        </Dialog.Body>

        <Dialog.Footer>
          <Button variant="secondary" onClick={handleClose}>
            <Button.Label>Cancel</Button.Label>
          </Button>
          <Button
            className="bg-error hover:bg-error/90"
            onClick={handleRevoke}
            disabled={revokeMutation.isPending}
          >
            <Button.Label>{revokeMutation.isPending ? 'Revoking…' : 'Revoke'}</Button.Label>
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}
