import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { FormError } from '@/components/FormError';
import { StatusPill } from '@/components/StatusPill';
import { useSetCoursePublished } from '../hooks/useCourses';
import type { CourseDetail } from '../types/courses.types';
import { ConfirmDialog } from './ConfirmDialog';

interface CourseStatusCardProps {
  course: CourseDetail;
  onChanged: (message: string) => void;
}

export function CourseStatusCard({ course, onChanged }: CourseStatusCardProps) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const publishMutation = useSetCoursePublished(course.id);
  const isPending = publishMutation.isPending;

  const setPublished = (published: boolean) => {
    if (isPending) return;
    publishMutation.mutate(published, {
      onSuccess: () => {
        setIsConfirmOpen(false);
        onChanged(published ? 'Course published' : 'Course unpublished');
      },
    });
  };

  return (
    <Card className="h-fit w-90 shrink-0">
      <Card.Header className="px-5 py-4">
        <h2 className="text-base font-semibold">Course Status</h2>
      </Card.Header>
      <Card.Body className="flex flex-col gap-5 p-5">
        <div className="flex items-center justify-between text-sm">
          Publication Status
          <StatusPill variant={course.isPublished ? 'published' : 'unpublished'} />
        </div>
        {course.isPublished ? (
          <Button
            className="bg-error hover:bg-error/90 cursor-pointer"
            onClick={() => {
              publishMutation.reset();
              setIsConfirmOpen(true);
            }}
          >
            <Button.Label>Unpublish</Button.Label>
          </Button>
        ) : (
          <>
            <div className="bg-surface flex flex-col gap-2 rounded-xl p-4">
              <p className="text-sm">Ready to Launch?</p>
              <p className="text-muted-foreground text-xs">
                Publish your course to make it available to students. You can always unpublish or
                modify content later.
              </p>
            </div>
            <FormError message={publishMutation.error?.message} />
            <Button
              className="cursor-pointer"
              disabled={isPending}
              onClick={() => setPublished(true)}
            >
              <Button.Label>{isPending ? 'Publishing...' : 'Publish'}</Button.Label>
            </Button>
          </>
        )}
      </Card.Body>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Unpublish Course"
        description="Students won't be able to open this course until it is published again."
        confirmLabel="Unpublish"
        isPending={isPending}
        error={publishMutation.error}
        onConfirm={() => setPublished(false)}
        onClose={() => setIsConfirmOpen(false)}
      />
    </Card>
  );
}
