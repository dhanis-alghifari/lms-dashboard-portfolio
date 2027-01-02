import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, type FieldErrors } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import { Button } from '@/components/Button';
import { ContentNotFound } from '@/components/ContentNotFound';
import { ErrorState } from '@/components/ErrorState';
import { PageHeader } from '@/components/PageHeader';
import { Skeleton } from '@/components/Skeleton';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { FormError } from '@/components/FormError';
import { applyFieldErrors } from '@/utils/applyFieldErrors';
import { useMentors, useSaveMentor } from '@/hooks/useMentors';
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
  const mentors = useMentors();
  if (mentors.isError) {
    return <ErrorState title="Mentors could not be loaded." onRetry={() => mentors.refetch()} />;
  }
  if (!mentors.data) return <Skeleton className="h-75 w-full" />;

  const mentor = mentors.data.find((item) => item.id === mentorId);
  if (!mentor) {
    return (
      <ContentNotFound title="Mentor not found" backTo="/mentors" backLabel="Back to mentors" />
    );
  }
  return <MentorForm mentor={mentor} />;
}

interface MentorFormProps {
  mentor?: Mentor;
}

function MentorForm({ mentor }: MentorFormProps) {
  const navigate = useNavigate();
  const saveMentor = useSaveMentor(mentor ?? null);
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
    if (mentor) return handleBack();
    saveMentor.mutate(values, {
      onSuccess: () => navigate('/mentors', { state: 'Mentor created', replace: true }),
      onError: (error) => applyFieldErrors(error, mentorFormSchema.keyof().options, setError),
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
          <Button variant="secondary" className="shadow-none" onClick={handleBack}>
            Cancel
          </Button>
          <Button type="submit" disabled={saveMentor.isPending} className="shadow-none">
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
        <TextAreaField
          label="Content"
          className="h-196 rounded-lg"
          {...register('longDescription')}
          error={errors.longDescription?.message}
        />
      </div>
    </form>
  );
}
