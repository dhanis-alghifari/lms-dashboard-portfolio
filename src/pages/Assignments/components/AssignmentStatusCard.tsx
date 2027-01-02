import { useState } from 'react';
import { Link } from 'react-router';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { FormError } from '@/components/FormError';
import { Icon } from '@/components/icons';
import { PublishCard } from '@/components/PublishCard';
import { useSetAssignmentPublished } from '@/hooks/useAssignments';
import type { AssignmentDetail } from '@/types/assignment.types';
import { cn } from '@/utils/cn';
import { formatDaysBetween, formatWibDateTime } from '@/utils/wibDate';

interface AssignmentStatusCardProps {
  assignment: AssignmentDetail;
  cohortName: string;
  onChanged: (message: string) => void;
}

export function AssignmentStatusCard({
  assignment,
  cohortName,
  onChanged,
}: AssignmentStatusCardProps) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const publishMutation = useSetAssignmentPublished(assignment.id);
  const isPending = publishMutation.isPending;

  const handlePublish = (published: boolean) => {
    if (isPending) return;
    publishMutation.mutate(published, {
      onSuccess: () => {
        setIsConfirmOpen(false);
        onChanged(published ? 'Assignment published' : 'Assignment unpublished');
      },
    });
  };

  const handleClose = () => {
    publishMutation.reset();
    setIsConfirmOpen(false);
  };

  return (
    <aside className="sticky top-5 ml-auto h-fit w-90 shrink-0">
      <PublishCard title="Assignment Status" isPublished={assignment.isPublished}>
        <PublishCard.Details>
          <Badge>{cohortName}</Badge>
          <div className="flex items-center gap-1.5">
            <Icon.Clock className="text-muted-foreground" />
            {formatDaysBetween(assignment.availableAt, assignment.dueAt)}
          </div>
          <div className="flex items-center gap-1.5">
            <Icon.Calendar className="text-muted-foreground" />
            Due date: {formatWibDateTime(assignment.dueAt)}
          </div>
        </PublishCard.Details>
        <PublishCard.Info itemName="Assignment" />
        {!isConfirmOpen && <FormError message={publishMutation.error?.message} />}
        <PublishCard.Actions>
          <Link
            to={`/assignments/${assignment.id}/edit`}
            className={cn(
              'inline-flex h-8.5 w-26 items-center justify-center rounded-md border px-3',
              'border-line bg-main text-foreground hover:bg-line text-[13px] font-medium'
            )}
          >
            Edit Content
          </Link>
          {assignment.isPublished ? (
            <Button disabled={isPending} variant="danger" onClick={() => setIsConfirmOpen(true)}>
              <Button.Label>Unpublish</Button.Label>
            </Button>
          ) : (
            <Button disabled={isPending} onClick={() => handlePublish(true)}>
              <Button.Label>Publish</Button.Label>
            </Button>
          )}
        </PublishCard.Actions>
      </PublishCard>
      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Unpublish Assignment"
        description="Students won't be able to open this assignment until it is published again."
        confirmLabel="Unpublish"
        isPending={isPending}
        error={publishMutation.error}
        onConfirm={() => handlePublish(false)}
        onClose={handleClose}
      />
    </aside>
  );
}
