import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm, type FieldErrors } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import { Button } from '@/components/Button';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { ContentNotFound } from '@/components/ContentNotFound';
import { ErrorState } from '@/components/ErrorState';
import { PageHeader } from '@/components/PageHeader';
import { RichTextEditor } from '@/components/richTextEditor';
import { Skeleton } from '@/components/Skeleton';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { FormError } from '@/components/FormError';
import { applyFieldErrors } from '@/utils/applyFieldErrors';
import { isNotFound } from '@/services/apiError';
import { useDeleteMentor, useMentor, useSaveMentor } from '@/hooks/useMentors';
import type { Mentor } from '@/types/mentor.types';
import { AvatarUploadField } from './components/AvatarUploadField';
import { LogoUploadField } from './components/LogoUploadField';
import { TagInput } from './components/TagInput';
import { INITIAL_MENTOR_FORM } from './constants/mentors.constants';
import { mentorFormSchema, type MentorFormData } from './schema/mentor.schema';

export function MentorFormPage() {
  const { mentorId } = useParams();
  if (!mentorId) return <MentorForm />;
  return <EditMentorForm key={mentorId} mentorId={mentorId} />;
}

interface EditMentorFormProps {
  mentorId: string;
}

function EditMentorForm({ mentorId }: EditMentorFormProps) {
  const mentor = useMentor(mentorId);
  if (isNotFound(mentor.error)) {
    return (
      <ContentNotFound title="Mentor not found" backTo="/mentors" backLabel="Back to mentors" />
    );
  }
  if (mentor.isError) {
    return <ErrorState title="Mentor could not be loaded." onRetry={() => mentor.refetch()} />;
  }
  if (!mentor.data) return <Skeleton className="h-75 w-full" />;
  return <MentorForm mentor={mentor.data} />;
}

interface MentorFormProps {
  mentor?: Mentor;
}

function MentorForm({ mentor }: MentorFormProps) {
  const navigate = useNavigate();
  const saveMentor = useSaveMentor(mentor ?? null);
  const deleteMentor = useDeleteMentor();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    setFocus,
    setError,
    formState: { errors },
  } = useForm<MentorFormData>({
    resolver: zodResolver(mentorFormSchema),
    defaultValues: mentor
      ? {
          ...mentor,
          avatarUrl: mentor.avatarUrl ?? '',
          companyLogoUrl: mentor.companyLogoUrl ?? '',
        }
      : INITIAL_MENTOR_FORM,
    shouldFocusError: false,
  });

  const handleBack = () => navigate('/mentors');

  const handleSave = (values: MentorFormData) => {
    saveMentor.mutate(values, {
      onSuccess: () =>
        navigate('/mentors', { state: mentor ? null : 'Mentor created', replace: true }),
      onError: (error) => applyFieldErrors(error, mentorFormSchema.keyof().options, setError),
    });
  };

  const handleDelete = () => {
    if (!mentor || deleteMentor.isPending) return;
    deleteMentor.mutate(mentor.id, {
      onSuccess: () => navigate('/mentors', { state: 'Mentor deleted', replace: true }),
    });
  };

  const handleInvalid = (fieldErrors: FieldErrors<MentorFormData>) => {
    const firstError = mentorFormSchema.keyof().options.find((name) => fieldErrors[name]);
    if (firstError) setFocus(firstError);
  };

  return (
    <form
      className="w-full min-w-0 [font-optical-sizing:none]"
      onSubmit={handleSubmit(handleSave, handleInvalid)}
    >
      <PageHeader className="flex-wrap gap-4">
        <div className="space-y-2">
          <PageHeader.Title>{mentor ? 'Edit Mentor' : 'Create Mentor'}</PageHeader.Title>
          <PageHeader.Description>
            {mentor ? 'Update mentor profile' : 'Create a new mentor profile'}
          </PageHeader.Description>
        </div>
        <PageHeader.Action className="gap-2.5">
          {mentor && (
            <Button
              variant="dangerText"
              onClick={() => {
                deleteMentor.reset();
                setIsDeleteOpen(true);
              }}
            >
              Delete
            </Button>
          )}
          <Button variant="secondary" className="shadow-none!" onClick={handleBack}>
            Cancel
          </Button>
          <Button type="submit" disabled={saveMentor.isPending} className="shadow-none!">
            {mentor ? 'Update' : 'Create'}
          </Button>
        </PageHeader.Action>
      </PageHeader>
      <div className="flex flex-col gap-5">
        <FormError message={saveMentor.error?.message} />
        <Controller
          control={control}
          name="avatarUrl"
          render={({ field, fieldState }) => (
            <div ref={(element) => field.ref(element?.querySelector('button'))}>
              <AvatarUploadField
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            </div>
          )}
        />
        <div className="grid gap-5 md:grid-cols-3">
          <TextField
            label="First Name"
            placeholder="Enter first name"
            {...register('firstName')}
            error={errors.firstName?.message}
          />
          <TextField
            label="Last Name"
            placeholder="Enter last name"
            {...register('lastName')}
            error={errors.lastName?.message}
          />
          <Controller
            control={control}
            name="companyLogoUrl"
            render={({ field, fieldState }) => (
              <div ref={(element) => field.ref(element?.querySelector('button'))}>
                <LogoUploadField
                  label="Company Thumbnail"
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                />
              </div>
            )}
          />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <TextField
            label="Title"
            placeholder="Enter title"
            {...register('title')}
            error={errors.title?.message}
          />
          <Controller
            control={control}
            name="expertises"
            render={({ field, fieldState }) => (
              <div ref={(element) => field.ref(element?.querySelector('input'))}>
                <TagInput
                  label="Expertise"
                  placeholder="Enter expertise"
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                />
              </div>
            )}
          />
        </div>
        <TextAreaField
          label="Description"
          placeholder="Enter description"
          {...register('shortDescription')}
          error={errors.shortDescription?.message}
        />
        <Controller
          control={control}
          name="longDescription"
          render={({ field }) => (
            <div ref={(element) => field.ref(element?.querySelector('[contenteditable]'))}>
              <RichTextEditor
                label="Content"
                defaultValue={field.value}
                onChange={field.onChange}
                error={errors.longDescription?.message}
                className="h-196"
              >
                <RichTextEditor.Toolbar />
                <RichTextEditor.Content
                  label="Content"
                  placeholder="Press / for commands..."
                  className="px-8 py-4"
                />
                <RichTextEditor.Footer />
              </RichTextEditor>
            </div>
          )}
        />
      </div>
      {mentor && (
        <ConfirmDialog
          isOpen={isDeleteOpen}
          title="Delete Mentor"
          description={`Delete "${mentor.fullName}"? This can't be undone.`}
          confirmLabel="Delete"
          isPending={deleteMentor.isPending}
          error={deleteMentor.error}
          onConfirm={handleDelete}
          onClose={() => setIsDeleteOpen(false)}
        />
      )}
    </form>
  );
}
