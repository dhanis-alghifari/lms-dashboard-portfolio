import { useState } from 'react';
import { useParams } from 'react-router';
import { ContentNotFound } from '@/components/ContentNotFound';
import { RichText } from '@/components/RichText';
import { Toast } from '@/components/Toast';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/utils/cn';
import { AssignmentStatusCard } from './components/AssignmentStatusCard';
import { PREVIEW_ASSIGNMENTS, PREVIEW_ASSIGNMENT_DETAIL } from './constants/assignments.preview';

export function AssignmentDetailPage() {
  const { assignmentId } = useParams();
  const { toast, showToast, hideToast } = useToast();
  const [assignments, setAssignments] = useState(PREVIEW_ASSIGNMENTS);
  const assignment = assignments.find((item) => item.id === assignmentId);

  if (!assignment) {
    return (
      <ContentNotFound
        title="Assignment not found"
        backTo="/assignments"
        backLabel="Back to assignments"
      />
    );
  }

  const handleChanged = (message: string) => {
    setAssignments(
      assignments.map((item) =>
        item.id === assignmentId ? { ...item, isPublished: !item.isPublished } : item
      )
    );
    showToast(message);
  };

  const longDescription =
    assignment.id === PREVIEW_ASSIGNMENT_DETAIL.id ? PREVIEW_ASSIGNMENT_DETAIL.longDescription : '';

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <header className="flex flex-col gap-5 wrap-anywhere">
        <p className="text-primary text-base font-semibold">Assignment</p>
        <h1 className="text-4xl font-semibold">{assignment.title}</h1>
        <div className="flex flex-col gap-2.5">
          <h2 className="text-base font-semibold">Objective</h2>
          <p className="text-muted-foreground text-base">{assignment.shortDescription}</p>
        </div>
      </header>

      <div className="flex gap-7.5">
        <article
          className={cn(
            'min-w-0 flex-1 [&_h3]:leading-8 [&_strong]:font-semibold',
            '[&_h3+p]:mt-5 [&_p+p]:mt-4 [&_p+h3]:mt-6 [&_p+h4]:mt-6',
            '[&_li]:pt-5 [&_li]:pl-1.5 [&_li:last-child]:pb-5',
            '[&_ul]:mt-7 [&_ol]:mt-7 [&_ul+p]:mt-7 [&_ol+p]:mt-7',
            '[&_pre+h4]:mt-10 [&_h4+p]:mt-6'
          )}
        >
          <RichText source={longDescription} variant="article" />
        </article>
        <AssignmentStatusCard
          assignment={{ ...assignment, longDescription }}
          cohortName="Cohort 1"
          onChanged={handleChanged}
        />
      </div>
      <Toast {...toast} onOpenChange={hideToast} />
    </div>
  );
}
