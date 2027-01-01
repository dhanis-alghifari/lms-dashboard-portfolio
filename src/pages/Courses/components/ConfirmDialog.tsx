import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  isPending: boolean;
  error: Error | null;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel,
  isPending,
  error,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const handleClose = () => {
    if (!isPending) onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <Dialog.Content maxWidth="max-w-[420px]">
        <Dialog.Header>
          <Dialog.Title>{title}</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <Dialog.Description className="wrap-anywhere">{description}</Dialog.Description>
        <FormError message={error?.message} />
        <Dialog.Footer>
          <Button variant="secondary" onClick={handleClose} disabled={isPending}>
            <Button.Label>Cancel</Button.Label>
          </Button>
          <Button className="bg-error hover:bg-error/90" onClick={onConfirm} disabled={isPending}>
            <Button.Label>{isPending ? 'Please wait...' : confirmLabel}</Button.Label>
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}
