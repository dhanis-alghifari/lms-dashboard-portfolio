import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { FormError } from '@/components/FormError';
import { Icon } from '@/components/icons';
import { PublishCard } from '@/components/PublishCard';
import { useSetCoursePublished } from '../hooks/useCourses';
import type { CourseDetail } from '../types/courses.types';
import { ConfirmDialog } from '@/components/ConfirmDialog';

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
    <PublishCard title="Course Status" isPublished={course.isPublished}>
      <div className="flex flex-col gap-5 p-5">
        <div className="flex items-center justify-between">
          <Link
            to={`/courses/${course.id}/visit`}
            className="hover:text-primary flex items-center gap-1.5"
          >
            Visit
            <Icon.ExternalLink className="text-muted-foreground" />
          </Link>
          {course.isPublished ? (
            <Button
              variant="danger"
              onClick={() => {
                publishMutation.reset();
                setIsConfirmOpen(true);
              }}
            >
              <Button.Label>Unpublish</Button.Label>
            </Button>
          ) : (
            <Button disabled={isPending} onClick={() => setPublished(true)}>
              <Button.Label>{isPending ? 'Publishing...' : 'Publish'}</Button.Label>
            </Button>
          )}
        </div>
        {!isConfirmOpen && <FormError message={publishMutation.error?.message} />}
      </div>
      <Card.Footer className="p-5">
        <div className="bg-surface flex flex-col gap-2 rounded-xl p-4">
          <p className="text-sm">Ready to Launch?</p>
          <p className="text-muted-foreground text-xs">
            Publish your course to make it available to students. You can always unpublish or modify
            content later.
          </p>
        </div>
      </Card.Footer>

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
    </PublishCard>
  );
}
