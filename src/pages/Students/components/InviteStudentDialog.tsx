import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Select } from 'radix-ui';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { Icon } from '@/components/icons';
import { INITIAL_INVITE_STUDENT_FORM } from '../constants/students.constants';
import { inviteStudentSchema, type InviteStudentFormData } from '../schema/students.schema';
import { useGetOrganizations, useInviteStudent } from '../hooks/useStudents';
import type { OrganizationItem } from '../types/students.types';

interface InviteStudentDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onInviteSuccess?: (invitedEmail: string) => void;
}

export function InviteStudentDialog({ isOpen, onOpenChange, onInviteSuccess }: InviteStudentDialogProps) {
  const {
    data: organizations = [],
    isError: hasOrganizationsError,
    refetch: refetchOrganizations,
  } = useGetOrganizations();
  const inviteMutation = useInviteStudent();
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InviteStudentFormData>({
    resolver: zodResolver(inviteStudentSchema),
    defaultValues: INITIAL_INVITE_STUDENT_FORM,
  });

  const onSubmit = (data: InviteStudentFormData) => {
    inviteMutation.mutate(
      {
        organizationId: Number(data.organization),
        email: data.email,
      },
      {
        onSuccess: () => {
          reset();
          onOpenChange(false);
          inviteMutation.reset();
          onInviteSuccess?.(data.email);
        },
      }
    );
  };

  const handleClose = () => {
    reset();
    inviteMutation.reset();
    onOpenChange(false);
  };

  const handleRetryOrganizations = () => {
    void refetchOrganizations();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Invite Student</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Dialog.Body>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="invite-email" className="text-foreground text-sm font-medium">
                Email
              </label>
              <input
                id="invite-email"
                type="email"
                placeholder="email@email.com"
                {...register('email')}
                className="border-input bg-main text-foreground placeholder:text-muted-foreground h-10 w-full rounded-md border px-3 text-sm outline-none"
              />
              {errors.email && <span className="text-error text-xs">{errors.email.message}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="invite-org" className="text-foreground text-sm font-medium">
                Organization
              </label>

              <Controller
                name="organization"
                control={control}
                render={({ field }) => (
                  <Select.Root
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={hasOrganizationsError}
                  >
                    <Select.Trigger
                      id="invite-org"
                      className="border-input bg-main text-foreground [&>span[data-placeholder]]:text-muted-foreground flex h-10 w-full cursor-pointer items-center justify-between rounded-md border px-3 text-sm"
                    >
                      <Select.Value placeholder="Select organization" />
                      <Select.Icon className="text-muted-foreground">
                        <Icon.ChevronDown className="size-4 shrink-0" />
                      </Select.Icon>
                    </Select.Trigger>

                    <Select.Portal>
                      <Select.Content
                        position="popper"
                        sideOffset={4}
                        className="border-line bg-main text-foreground z-50 w-(--radix-select-trigger-width) min-w-(--radix-select-trigger-width) overflow-hidden rounded-md border p-1 shadow-md"
                      >
                        <Select.Viewport className="w-full">
                          {organizations.map((org: OrganizationItem) => (
                            <Select.Item
                              key={org.id}
                              value={String(org.id)}
                              className="hover:bg-line text-foreground flex w-full cursor-pointer items-center rounded px-3 py-2 text-sm"
                            >
                              <Select.ItemText>{org.name}</Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Viewport>
                      </Select.Content>
                    </Select.Portal>
                  </Select.Root>
                )}
              />
              {errors.organization && (
                <span className="text-error text-xs">{errors.organization.message}</span>
              )}
              {hasOrganizationsError && (
                <div className="bg-error/10 flex items-center justify-between gap-3 rounded-md px-3 py-2">
                  <span className="text-error text-xs">
                    Organization options could not be loaded.
                  </span>
                  <Button variant="secondary" onClick={handleRetryOrganizations}>
                    <Button.Label>Try Again</Button.Label>
                  </Button>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="invite-message" className="text-foreground text-sm font-medium">
                Invitation Message
              </label>
              <textarea
                id="invite-message"
                rows={4}
                placeholder="Write invitation message"
                {...register('message')}
                className="border-input bg-main text-foreground placeholder:text-muted-foreground w-full resize-none rounded-md border p-3 text-sm outline-none"
              />
              {errors.message && (
                <span className="text-error text-xs">{errors.message.message}</span>
              )}
            </div>

            {inviteMutation.isError && (
              <p className="bg-error/10 text-error rounded-md px-3 py-2 text-xs">
                {inviteMutation.error.message ||
                  'The invitation could not be sent. Please try again.'}
              </p>
            )}
          </Dialog.Body>

          <Dialog.Footer>
            <button
              type="button"
              onClick={handleClose}
              className="border-line bg-main hover:bg-line text-foreground flex h-9 cursor-pointer items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors"
            >
              Cancel
            </button>

            <Button
              variant="primary"
              type="submit"
              disabled={inviteMutation.isPending || hasOrganizationsError}
              className="h-9 px-4"
            >
              <Button.Label>
                {inviteMutation.isPending ? 'Sending...' : 'Send Invitation'}
              </Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
