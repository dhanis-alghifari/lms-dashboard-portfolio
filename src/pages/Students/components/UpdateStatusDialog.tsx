import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Select } from 'radix-ui';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { StatusPill } from '@/components/StatusPill';
import { Icon } from '@/components/icons';
import { updateStatusSchema, type UpdateStatusFormData } from '../schema/students.schema';
import { useUpdateStudentStatus } from '../hooks/useStudents';
import {
  UPDATE_STATUS_OPTIONS,
  type StatusPillVariantType,
} from '../constants/students.constants';

interface UpdateStatusDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  studentId: string;
  currentStatus: StatusPillVariantType;
  onUpdateSuccess?: () => void;
}

export function UpdateStatusDialog({
  isOpen,
  onOpenChange,
  studentId,
  currentStatus,
  onUpdateSuccess,
}: UpdateStatusDialogProps) {
  const updateMutation = useUpdateStudentStatus(studentId);
  const { control, handleSubmit, reset } = useForm<UpdateStatusFormData>({
    resolver: zodResolver(updateStatusSchema),
    values: { status: currentStatus },
  });

  const onSubmit = (data: UpdateStatusFormData) => {
    updateMutation.mutate(data, {
      onSuccess: () => {
        onOpenChange(false);
        onUpdateSuccess?.();
      },
    });
  };

  const handleClose = () => {
    reset();
    updateMutation.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <Dialog.Content maxWidth="max-w-[420px]">
        <Dialog.Header>
          <Dialog.Title>Update Status</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body>
            <div className="flex flex-col gap-2">
              <label htmlFor="update-status-select" className="text-foreground text-sm font-medium">
                Change status
              </label>

              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select.Root value={field.value} onValueChange={field.onChange}>
                    <Select.Trigger
                      id="update-status-select"
                      className="border-input bg-main flex h-10 w-full cursor-pointer items-center justify-between rounded-md border px-3 text-sm outline-none"
                    >
                      <Select.Value>
                        <StatusPill variant={field.value} />
                      </Select.Value>
                      <Icon.ChevronDown className="text-muted-foreground size-4 shrink-0" />
                    </Select.Trigger>

                    <Select.Portal>
                      <Select.Content
                        position="popper"
                        sideOffset={4}
                        className="border-line bg-main text-foreground z-50 w-(--radix-select-trigger-width) min-w-(--radix-select-trigger-width) overflow-hidden rounded-md border p-1 shadow-md"
                      >
                        <Select.Viewport className="w-full">
                          {UPDATE_STATUS_OPTIONS.map((status) => (
                            <Select.Item
                              key={status}
                              value={status}
                              className="hover:bg-line text-foreground flex w-full cursor-pointer items-center rounded px-3 py-2 text-sm outline-none"
                            >
                              <Select.ItemText>
                                <StatusPill variant={status} />
                              </Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Viewport>
                      </Select.Content>
                    </Select.Portal>
                  </Select.Root>
                )}
              />
            </div>
            {updateMutation.isError && (
              <p className="text-error text-xs">{updateMutation.error.message}</p>
            )}
          </Dialog.Body>

          <Dialog.Footer>
            <Button variant="secondary" onClick={handleClose}>
              <Button.Label>Close</Button.Label>
            </Button>
            <Button variant="primary" type="submit" disabled={updateMutation.isPending}>
              <Button.Label>Save</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
