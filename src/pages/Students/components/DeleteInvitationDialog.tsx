import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { useDeleteInvitation } from '../hooks/useStudents';
import type { StudentInvitationItem } from '../types/students.types';

interface DeleteInvitationDialogProps {
  invitation: StudentInvitationItem | null;
  onClose: () => void;
  onDeleteSuccess?: (email: string) => void;
}

// Rendered by the page, not the row: the row unmounts once its invitation is deleted.
export function DeleteInvitationDialog({
  invitation,
  onClose,
  onDeleteSuccess,
}: DeleteInvitationDialogProps) {
  const deleteMutation = useDeleteInvitation();

  const handleClose = () => {
    deleteMutation.reset();
    onClose();
  };

  const handleDelete = () => {
    if (!invitation) return;
    deleteMutation.mutate(invitation.id, {
      onSuccess: () => {
        onClose();
        onDeleteSuccess?.(invitation.email);
      },
    });
  };

  return (
    <Dialog open={invitation !== null} onOpenChange={handleClose}>
      <Dialog.Content maxWidth="max-w-[420px]">
        <Dialog.Header>
          <Dialog.Title>Delete Invitation</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>

        <Dialog.Body>
          <p className="text-foreground text-sm">
            Delete the pending invitation for {invitation?.email}?
          </p>
          {deleteMutation.isError && (
            <p className="text-error text-xs">{deleteMutation.error.message}</p>
          )}
        </Dialog.Body>

        <Dialog.Footer>
          <Button variant="secondary" onClick={handleClose}>
            <Button.Label>Cancel</Button.Label>
          </Button>
          <Button
            className="bg-error hover:bg-error/90"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
          >
            <Button.Label>Delete</Button.Label>
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}
