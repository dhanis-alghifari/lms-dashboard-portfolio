import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { SelectField } from '@/components/form/SelectField';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { useCreateLiveSession } from '@/hooks/useLiveSessions';
import type { NewLiveSession } from '@/types/liveSession.types';
import type { OrganizationItem } from '@/types/organization.types';
import { applyFieldErrors } from '@/utils/applyFieldErrors';
import { wibInputToIso } from '@/utils/wibDate';
import { INITIAL_LIVE_SESSION_FORM } from '../constants/liveSessions.constants';
import { liveSessionFormSchema, type LiveSessionFormData } from '../schema/liveSession.schema';

interface CreateLiveSessionDialogProps {
  cohorts: OrganizationItem[];
  onClose: () => void;
  onCreated: (session: NewLiveSession) => void;
}

// Keeps the browser's date field at four-digit years.
const LATEST_DATE_TIME = '9999-12-31T23:59';

// Rendered only while open, so every opening starts from an empty form.
export function CreateLiveSessionDialog({
  cohorts,
  onClose,
  onCreated,
}: CreateLiveSessionDialogProps) {
  const createMutation = useCreateLiveSession();
  const { register, control, handleSubmit, setError, formState } = useForm<LiveSessionFormData>({
    resolver: zodResolver(liveSessionFormSchema),
    defaultValues: INITIAL_LIVE_SESSION_FORM,
  });
  const { errors } = formState;
  const isPending = createMutation.isPending;

  const handleClose = () => {
    if (!isPending) onClose();
  };

  const onSubmit = (values: LiveSessionFormData) => {
    if (isPending) return;
    const session = {
      ...values,
      startAt: wibInputToIso(values.startAt),
      endAt: wibInputToIso(values.endAt),
    };
    createMutation.mutate(session, {
      onSuccess: () => {
        onClose();
        onCreated(session);
      },
      onError: (error) =>
        applyFieldErrors(
          error,
          ['organizationId', 'title', 'startAt', 'endAt', 'description'],
          setError
        ),
    });
  };

  return (
    <Dialog open onOpenChange={handleClose}>
      <Dialog.Content maxWidth="max-w-2xl">
        <Dialog.Header>
          <Dialog.Title>Create Live Session</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>

        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body className="gap-6">
            <Controller
              name="organizationId"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Organization"
                  placeholder="Select organization"
                  value={field.value}
                  onChange={field.onChange}
                  options={cohorts.map(({ id, name }) => ({ value: id, label: name }))}
                  error={errors.organizationId?.message}
                  disabled={isPending}
                />
              )}
            />
            <TextField
              label="Title"
              placeholder="Enter title"
              error={errors.title?.message}
              disabled={isPending}
              {...register('title')}
            />
            <div className="grid grid-cols-2 items-start gap-6">
              <TextField
                label="Start Time"
                type="datetime-local"
                max={LATEST_DATE_TIME}
                hint="Jakarta time (WIB)"
                error={errors.startAt?.message}
                disabled={isPending}
                {...register('startAt')}
              />
              <TextField
                label="End Time"
                type="datetime-local"
                max={LATEST_DATE_TIME}
                hint="Jakarta time (WIB)"
                error={errors.endAt?.message}
                disabled={isPending}
                {...register('endAt')}
              />
            </div>
            <TextAreaField
              label="Description"
              placeholder="Enter description"
              className="h-43.75"
              error={errors.description?.message}
              disabled={isPending}
              {...register('description')}
            />
            <FormError message={createMutation.error?.message} />
          </Dialog.Body>

          <Dialog.Footer className="pt-5">
            <Button variant="secondary" onClick={handleClose} disabled={isPending}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit" disabled={isPending}>
              <Button.Label>{isPending ? 'Creating...' : 'Create'}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
