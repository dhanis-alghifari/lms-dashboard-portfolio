import { useParams } from 'react-router';
import { ContentNotFound } from '@/components/ContentNotFound';
import { ErrorState } from '@/components/ErrorState';
import { Skeleton } from '@/components/Skeleton';
import { RichText } from '@/components/RichText';
import { Toast } from '@/components/Toast';
import { useGetAssignment } from '@/hooks/useAssignments';
import { useOrganizations } from '@/hooks/useOrganizations';
import { isNotFound } from '@/services/apiError';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/utils/cn';
import { AssignmentStatusCard } from './components/AssignmentStatusCard';

export function AssignmentDetailPage() {
  const { assignmentId = '' } = useParams();
  const { toast, showToast, hideToast } = useToast();
  const assignmentQuery = useGetAssignment(assignmentId);
  const cohortsQuery = useOrganizations();
  const assignment = assignmentQuery.data;

  if (isNotFound(assignmentQuery.error)) {
    return (
      <ContentNotFound
        title="Assignment not found"
        backTo="/assignments"
        backLabel="Back to assignments"
      />
    );
  }

  if (assignmentQuery.isError || cohortsQuery.isError) {
    const handleRetry = () => {
      if (assignmentQuery.isError) assignmentQuery.refetch();
      if (cohortsQuery.isError) cohortsQuery.refetch();
    };
    return <ErrorState title="The assignment could not be loaded." onRetry={handleRetry} />;
  }
  if (!assignment || cohortsQuery.isLoading) return <Skeleton className="h-75 w-full" />;

  const cohort = cohortsQuery.data?.find((item) => item.id === assignment.organizationId);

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
            '[&_h3+p]:mt-5 [&_p+h3]:mt-6 [&_p+h4]:mt-6 [&_p+p]:mt-4',
            '[&_li]:pt-5 [&_li]:pl-1.5 [&_li:last-child]:pb-5',
            '[&_ol]:mt-7 [&_ol+p]:mt-7 [&_ul]:mt-7 [&_ul+p]:mt-7',
            '[&_h4+p]:mt-6 [&_pre+h4]:mt-10'
          )}
        >
          <RichText source={assignment.longDescription} variant="article" />
        </article>
        <AssignmentStatusCard
          assignment={assignment}
          cohortName={cohort?.name ?? '-'}
          onChanged={showToast}
        />
      </div>
      <Toast {...toast} onOpenChange={hideToast} />
    </div>
  );
}
