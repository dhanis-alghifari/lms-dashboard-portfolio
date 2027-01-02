import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { SelectField } from '@/components/form/SelectField';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { useOrganizations } from '@/hooks/useOrganizations';
import { isApiMode } from '@/services/dataSource';
import { INITIAL_INVITE_STUDENT_FORM } from '../constants/students.constants';
import { useInviteStudent } from '../hooks/useStudents';
import { inviteStudentSchema, type InviteStudentFormData } from '../schema/students.schema';

interface InviteStudentDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onInviteSuccess?: (invitedEmail: string) => void;
}

export function InviteStudentDialog({
  isOpen,
  onOpenChange,
  onInviteSuccess,
}: InviteStudentDialogProps) {
  const {
    data: organizations = [],
    isError: hasOrganizationsError,
    refetch: refetchOrganizations,
  } = useOrganizations();
  const inviteMutation = useInviteStudent();
  const { register, control, handleSubmit, reset, formState } = useForm<InviteStudentFormData>({
    resolver: zodResolver(inviteStudentSchema),
    defaultValues: INITIAL_INVITE_STUDENT_FORM,
  });
  const { errors } = formState;
  const isPending = inviteMutation.isPending;

  const handleClose = () => {
    if (isPending) return;
    reset();
    inviteMutation.reset();
    onOpenChange(false);
  };

  const onSubmit = ({ email, organization }: InviteStudentFormData) => {
    if (isPending) return;
    inviteMutation.mutate(
      { organizationId: organization, email },
      {
        onSuccess: () => {
          reset();
          onOpenChange(false);
          inviteMutation.reset();
          onInviteSuccess?.(email);
        },
      }
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <Dialog.Content className="pt-7.5">
        <Dialog.Header>
          <Dialog.Title>Invite Student</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>

        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body className="gap-6">
            <TextField
              label="Email"
              type="email"
              placeholder="email@email.com"
              error={errors.email?.message}
              disabled={isPending}
              {...register('email')}
            />
            <Controller
              name="organization"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Organization"
                  placeholder="Select organization"
                  value={field.value}
                  onChange={field.onChange}
                  options={organizations.map(({ id, name }) => ({ value: id, label: name }))}
                  error={errors.organization?.message}
                  disabled={hasOrganizationsError || isPending}
                />
              )}
            />
            {hasOrganizationsError && (
              <div className="bg-error/10 flex items-center justify-between gap-3 rounded-md px-3 py-2">
                <span className="text-error text-xs">
                  Organization options could not be loaded.
                </span>
                <Button variant="secondary" onClick={() => void refetchOrganizations()}>
                  <Button.Label>Try Again</Button.Label>
                </Button>
              </div>
            )}
            {/* The API sends a fixed email and takes no message, so the field is off there. */}
            <TextAreaField
              label="Invitation Message"
              placeholder={
                isApiMode ? 'The email text is fixed for now' : 'Write invitation message'
              }
              className="h-15.75"
              disabled={isApiMode || isPending}
              {...register('message')}
            />
            <FormError message={inviteMutation.error?.message} />
          </Dialog.Body>

          <Dialog.Footer>
            <Button variant="secondary" onClick={handleClose} disabled={isPending}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit" disabled={isPending || hasOrganizationsError}>
              <Button.Label>{isPending ? 'Sending...' : 'Send Invitation'}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
