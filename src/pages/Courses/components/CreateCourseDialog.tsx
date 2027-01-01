import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { ImageUploadField } from '@/components/form/ImageUploadField';
import { MultiSelectField } from '@/components/form/MultiSelectField';
import { SelectField } from '@/components/form/SelectField';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { useOrganizations } from '@/hooks/useOrganizations';
import { INITIAL_COURSE_FORM } from '../constants/courses.constants';
import { useCreateCourse, useGetMentors } from '../hooks/useCourses';
import { courseFormSchema, type CourseFormData } from '../schema/course.schema';

interface CreateCourseDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (title: string) => void;
}

export function CreateCourseDialog({ isOpen, onClose, onCreated }: CreateCourseDialogProps) {
  const mentorsQuery = useGetMentors();
  const organizationsQuery = useOrganizations();
  const createMutation = useCreateCourse();
  const { register, control, handleSubmit, reset, formState } = useForm<CourseFormData>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: INITIAL_COURSE_FORM,
  });
  const { errors } = formState;
  const isPending = createMutation.isPending;
  const hasOptionsError = mentorsQuery.isError || organizationsQuery.isError;

  const mentorOptions = (mentorsQuery.data ?? []).map(({ id, name }) => ({
    value: id,
    label: name,
  }));
  const organizationOptions = (organizationsQuery.data ?? []).map(({ id, name }) => ({
    value: id,
    label: name,
  }));

  const handleClose = () => {
    if (isPending) return;
    reset();
    createMutation.reset();
    onClose();
  };

  const onSubmit = (course: CourseFormData) => {
    if (isPending) return;
    createMutation.mutate(course, {
      onSuccess: () => {
        reset();
        createMutation.reset();
        onClose();
        onCreated(course.title);
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <Dialog.Content maxWidth="max-w-xl">
        <Dialog.Header>
          <Dialog.Title>Add Course</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <Dialog.Description>Fill in the course details to create a new course.</Dialog.Description>

        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body className="gap-6">
            <Controller
              name="thumbnailUrl"
              control={control}
              render={({ field }) => (
                <ImageUploadField
                  label="Thumbnail (optional)"
                  value={field.value}
                  onChange={field.onChange}
                  disabled={isPending}
                />
              )}
            />
            <Controller
              name="mentorId"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Mentor"
                  placeholder="Select mentor"
                  value={field.value}
                  onChange={field.onChange}
                  options={mentorOptions}
                  error={errors.mentorId?.message}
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
            <TextAreaField
              label="Description"
              placeholder="Enter description"
              error={errors.description?.message}
              disabled={isPending}
              {...register('description')}
            />
            <Controller
              name="organizationIds"
              control={control}
              render={({ field }) => (
                <MultiSelectField
                  label="Organization"
                  placeholder="Select organization"
                  value={field.value}
                  onChange={field.onChange}
                  options={organizationOptions}
                  error={errors.organizationIds?.message}
                  disabled={isPending}
                />
              )}
            />
            <FormError
              message={
                hasOptionsError
                  ? 'Mentors or organizations could not be loaded. Close this form and try again.'
                  : createMutation.error?.message
              }
            />
          </Dialog.Body>

          <Dialog.Footer className="pt-5">
            <Button variant="secondary" onClick={handleClose} disabled={isPending}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit" disabled={isPending || hasOptionsError}>
              <Button.Label>{isPending ? 'Creating...' : 'Create'}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
