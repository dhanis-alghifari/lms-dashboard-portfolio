import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { StatusPill } from '@/components/StatusPill';
import { SelectField } from '@/components/form/SelectField';
import { LEARNING_STATUSES } from '../constants/students.constants';
import { useUpdateStudentStatus } from '../hooks/useStudents';
import { updateStatusSchema, type UpdateStatusFormData } from '../schema/students.schema';
import type { StudentListItem } from '../types/students.types';

interface UpdateStatusDialogProps {
  student: StudentListItem;
  onClose: () => void;
  onUpdateSuccess: (studentName: string) => void;
}

const STATUS_OPTIONS = LEARNING_STATUSES.map((status) => ({
  value: status,
  label: status,
  content: <StatusPill variant={status} />,
}));

// Rendered only while open, so every opening starts from the student's current status.
export function UpdateStatusDialog({ student, onClose, onUpdateSuccess }: UpdateStatusDialogProps) {
  const updateMutation = useUpdateStudentStatus(student.id);
  const { control, handleSubmit } = useForm<UpdateStatusFormData>({
    resolver: zodResolver(updateStatusSchema),
    defaultValues: { learningStatus: student.learningStatus ?? 'ongoing' },
  });
  const isPending = updateMutation.isPending;

  const handleClose = () => {
    if (!isPending) onClose();
  };

  const onSubmit = ({ learningStatus }: UpdateStatusFormData) => {
    if (isPending) return;
    updateMutation.mutate(learningStatus, {
      onSuccess: () => {
        onClose();
        onUpdateSuccess(student.name);
      },
    });
  };

  return (
    <Dialog open onOpenChange={handleClose}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Update Status</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>

        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body>
            <Controller
              name="learningStatus"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Change status"
                  value={field.value}
                  onChange={field.onChange}
                  options={STATUS_OPTIONS}
                  disabled={isPending}
                />
              )}
            />
            <FormError message={updateMutation.error?.message} />
          </Dialog.Body>

          <Dialog.Footer>
            <Button variant="secondary" onClick={handleClose} disabled={isPending}>
              <Button.Label>Close</Button.Label>
            </Button>
            <Button type="submit" disabled={isPending}>
              <Button.Label>{isPending ? 'Saving...' : 'Save'}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
