import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { TextField } from '@/components/form/TextField';
import { applyFieldErrors } from '@/utils/applyFieldErrors';
import { useSaveSection } from '../hooks/useCourseContent';
import { sectionFormSchema, type SectionFormData } from '../schema/content.schema';
import type { CourseSection } from '../types/courses.types';

interface SectionFormDialogProps {
  courseId: string;
  /** The section being edited, or null to create one. */
  section: CourseSection | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

// Rendered only while open, so every opening starts from fresh default values.
export function SectionFormDialog({ courseId, section, onClose, onSaved }: SectionFormDialogProps) {
  const saveMutation = useSaveSection(courseId, section);
  const { register, handleSubmit, setError, formState } = useForm<SectionFormData>({
    resolver: zodResolver(sectionFormSchema),
    defaultValues: { name: section?.name ?? '' },
  });
  const isPending = saveMutation.isPending;
  const submitLabel = section ? 'Update' : 'Create';

  const handleClose = () => {
    if (!isPending) onClose();
  };

  const onSubmit = (values: SectionFormData) => {
    if (isPending) return;
    saveMutation.mutate(values, {
      onSuccess: () => {
        onClose();
        onSaved(section ? 'Section updated' : 'Section created');
      },
      onError: (error) => applyFieldErrors(error, ['name'], setError),
    });
  };

  return (
    <Dialog open onOpenChange={handleClose}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>{section ? 'Edit Section' : 'Create Section'}</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body>
            <TextField
              label="Section Name"
              placeholder="Enter section name"
              error={formState.errors.name?.message}
              disabled={isPending}
              {...register('name')}
            />
            <FormError message={saveMutation.error?.message} />
          </Dialog.Body>
          <Dialog.Footer className="pt-5">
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
