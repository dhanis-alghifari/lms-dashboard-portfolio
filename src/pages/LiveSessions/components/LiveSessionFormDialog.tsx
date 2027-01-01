import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { DateTimeField } from '@/components/form/DateTimeField';
import { SelectField } from '@/components/form/SelectField';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { useSaveLiveSession } from '@/hooks/useLiveSessions';
import type { LiveSession, NewLiveSession } from '@/types/liveSession.types';
import type { OrganizationItem } from '@/types/organization.types';
import { applyFieldErrors } from '@/utils/applyFieldErrors';
import { isoToWibInput, wibInputToIso } from '@/utils/wibDate';
import { INITIAL_LIVE_SESSION_FORM } from '../constants/liveSessions.constants';
import { liveSessionFormSchema, type LiveSessionFormData } from '../schema/liveSession.schema';

interface LiveSessionFormDialogProps {
  /** The session being edited, or null to create one. */
  session: LiveSession | null;
  cohorts: OrganizationItem[];
  onClose: () => void;
  onSaved: (session: NewLiveSession) => void;
}

function toFormValues({ startAt, endAt, ...session }: LiveSession): LiveSessionFormData {
  return {
    organizationId: session.organizationId,
    title: session.title,
    description: session.description,
    startAt: isoToWibInput(startAt),
    endAt: isoToWibInput(endAt),
  };
}

// Rendered only while open, so every opening starts from fresh default values.
export function LiveSessionFormDialog({
  session,
  cohorts,
  onClose,
  onSaved,
}: LiveSessionFormDialogProps) {
  const saveMutation = useSaveLiveSession(session);
  const { register, control, handleSubmit, setError, formState } = useForm<LiveSessionFormData>({
    resolver: zodResolver(liveSessionFormSchema),
    defaultValues: session ? toFormValues(session) : INITIAL_LIVE_SESSION_FORM,
  });
  const { errors } = formState;
  const isPending = saveMutation.isPending;
  const submitLabel = session ? 'Update' : 'Create';

  const handleClose = () => {
    if (!isPending) onClose();
  };

  const onSubmit = (values: LiveSessionFormData) => {
    if (isPending) return;
    const savedSession = {
      ...values,
      startAt: wibInputToIso(values.startAt),
      endAt: wibInputToIso(values.endAt),
    };
    saveMutation.mutate(savedSession, {
      onSuccess: () => {
        onClose();
        onSaved(savedSession);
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
          <Dialog.Title>{session ? 'Edit Live Session' : 'Create Live Session'}</Dialog.Title>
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
            <div className="grid grid-cols-[1fr_1rem_1fr] items-start gap-4">
              <Controller
                name="startAt"
                control={control}
                render={({ field }) => (
                  <DateTimeField
                    label="Start Time"
                    value={field.value}
                    onChange={field.onChange}
                    defaultTime="19:00"
                    hint="Jakarta time (WIB)"
                    error={errors.startAt?.message}
                    disabled={isPending}
                  />
                )}
              />
              <span aria-hidden="true" className="bg-line mt-10.25 h-px" />
              <Controller
                name="endAt"
                control={control}
                render={({ field }) => (
                  <DateTimeField
                    label="End Time"
                    value={field.value}
                    onChange={field.onChange}
                    defaultTime="21:00"
                    hint="Jakarta time (WIB)"
                    error={errors.endAt?.message}
                    disabled={isPending}
                  />
                )}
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
            <FormError message={saveMutation.error?.message} />
          </Dialog.Body>

          <Dialog.Footer className="pt-11">
            <Button variant="secondary" onClick={handleClose} disabled={isPending}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit" disabled={isPending}>
              <Button.Label>{isPending ? 'Saving...' : submitLabel}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
