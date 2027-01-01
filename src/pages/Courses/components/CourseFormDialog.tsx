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
import { useGetMentors, useSaveCourse } from '../hooks/useCourses';
import { courseFormSchema, type CourseFormData } from '../schema/course.schema';
import type { EditableCourse } from '../types/courses.types';

interface CourseFormDialogProps {
  /** The course being edited, or null to create one. */
  course: EditableCourse | null;
  onClose: () => void;
  onSaved: (title: string) => void;
}

function toFormValues(course: EditableCourse): CourseFormData {
  const { title, description, thumbnailUrl, mentorId, organizationIds } = course;
  return { title, description, thumbnailUrl: thumbnailUrl ?? '', mentorId, organizationIds };
}

// Rendered only while open, so every opening starts from fresh default values.
export function CourseFormDialog({ course, onClose, onSaved }: CourseFormDialogProps) {
  const mentorsQuery = useGetMentors();
  const organizationsQuery = useOrganizations();
  const saveMutation = useSaveCourse(course);
  const { register, control, handleSubmit, formState } = useForm<CourseFormData>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: course ? toFormValues(course) : INITIAL_COURSE_FORM,
  });
  const { errors } = formState;
  const isPending = saveMutation.isPending;
  const submitLabel = course ? 'Update' : 'Create';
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
    if (!isPending) onClose();
  };

  const onSubmit = (values: CourseFormData) => {
    if (isPending) return;
    saveMutation.mutate(values, {
      onSuccess: () => {
        onClose();
        onSaved(values.title);
      },
    });
  };

  return (
    <Dialog open onOpenChange={handleClose}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>{course ? 'Edit Course' : 'Add Course'}</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <Dialog.Description>
          {course
            ? 'Fill in the course details to edit course.'
            : 'Fill in the course details to create a new course.'}
        </Dialog.Description>

        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body className="gap-6">
            <Controller
              name="thumbnailUrl"
              control={control}
              render={({ field }) => (
                <ImageUploadField
                  label="Thumbnail"
                  value={field.value}
                  onChange={field.onChange}
                  // The API can replace a saved thumbnail but has no way to clear it.
                  canRemove={!course?.thumbnailUrl}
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
                  placeholder="Select Organization"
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
                  : saveMutation.error?.message
              }
            />
          </Dialog.Body>

          <Dialog.Footer>
            <Button variant="secondary" onClick={handleClose} disabled={isPending}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit" disabled={isPending || hasOptionsError}>
              <Button.Label>{isPending ? 'Saving...' : submitLabel}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
