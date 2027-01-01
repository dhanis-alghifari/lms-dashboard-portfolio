import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { applyFieldErrors } from '@/utils/applyFieldErrors';
import { useSaveModule } from '../hooks/useCourseContent';
import { moduleFormSchema, type ModuleFormData } from '../schema/content.schema';
import type { CourseModule, SectionAddress } from '../types/courses.types';

interface ModuleFormDialogProps {
  address: SectionAddress;
  /** The module being edited, or null to create one. */
  module: CourseModule | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

// Rendered only while open, so every opening starts from fresh default values.
export function ModuleFormDialog({ address, module, onClose, onSaved }: ModuleFormDialogProps) {
  const saveMutation = useSaveModule(address, module);
  const source = module?.source ?? 'youtube_url';
  const { register, handleSubmit, setError, formState } = useForm<ModuleFormData>({
    resolver: zodResolver(moduleFormSchema),
    defaultValues: {
      source,
      title: module?.title ?? '',
      description: module?.description ?? '',
      assetUrl: module?.videoUrl ?? '',
    },
  });
  const { errors } = formState;
  const isPending = saveMutation.isPending;
  const submitLabel = module ? 'Update' : 'Create';

  const handleClose = () => {
    if (!isPending) onClose();
  };

  const onSubmit = (values: ModuleFormData) => {
    if (isPending) return;
    saveMutation.mutate(values, {
      onSuccess: () => {
        onClose();
        onSaved(module ? 'Module updated' : 'Module created');
      },
      onError: (error) => applyFieldErrors(error, ['title', 'description', 'assetUrl'], setError),
    });
  };

  return (
    <Dialog open onOpenChange={handleClose}>
      <Dialog.Content maxWidth="max-w-xl">
        <Dialog.Header>
          <Dialog.Title>{module ? 'Edit Module' : 'Create Module'}</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Dialog.Body className="gap-6">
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
            {/* A class recording keeps its own video, so only its text can be edited here. */}
            {source === 'youtube_url' && (
              <TextField
                label="YouTube URL"
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                error={errors.assetUrl?.message}
                disabled={isPending}
                {...register('assetUrl')}
              />
            )}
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
