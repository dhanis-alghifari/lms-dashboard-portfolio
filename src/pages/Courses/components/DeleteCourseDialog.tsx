import { useDeleteCourse } from '../hooks/useCourses';
import type { EditableCourse } from '../types/courses.types';
import { ConfirmDialog } from '@/components/ConfirmDialog';

interface DeleteCourseDialogProps {
  course: EditableCourse;
  onClose: () => void;
  onDeleted: () => void;
}

export function DeleteCourseDialog({ course, onClose, onDeleted }: DeleteCourseDialogProps) {
  const deleteMutation = useDeleteCourse();

  return (
    <ConfirmDialog
      isOpen
      title="Delete Course"
      description={`Delete "${course.title}" with all of its sections and modules? This can't be undone.`}
      confirmLabel="Delete"
      isPending={deleteMutation.isPending}
      error={deleteMutation.error}
      onConfirm={() => deleteMutation.mutate(course.id, { onSuccess: onDeleted })}
      onClose={onClose}
    />
  );
}
