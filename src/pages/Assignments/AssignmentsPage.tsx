import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { CohortFilter } from '@/components/CohortFilter';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { ErrorState } from '@/components/ErrorState';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/SearchInput';
import { Toast } from '@/components/Toast';
import { useActiveCohort } from '@/hooks/useActiveCohort';
import { useDeleteAssignment, useGetAssignments } from '@/hooks/useAssignments';
import { useDebounce } from '@/hooks/useDebounce';
import { usePageGuard } from '@/hooks/usePageGuard';
import { useListFilters } from '@/hooks/useListFilters';
import type { AssignmentListItem } from '@/types/assignment.types';
import { createQueryParams } from '@/utils/queryParams';
import { AssignmentsTable } from './components/AssignmentsTable';

export function AssignmentsPage() {
  const navigate = useNavigate();
  const { state, pathname, search: queryString } = useLocation();
  const [isCreated, setIsCreated] = useState(state === 'Assignment created');

  useEffect(() => {
    if (state === 'Assignment created') navigate(pathname + queryString, { replace: true });
  }, [state, navigate, pathname, queryString]);

  const filters = useListFilters();
  const { search, page, pageSize, setPage } = filters;
  const cohortsQuery = useActiveCohort(filters.cohort);
  const { cohorts, cohortId } = cohortsQuery;

  const query = search.trim();
  const debouncedQuery = useDebounce(query, 400);
  const isSearchPending = query !== debouncedQuery;

  const assignmentsQuery = useGetAssignments(
    {
      organizationId: cohortId,
      offset: (page - 1) * pageSize,
      limit: pageSize,
      query: debouncedQuery || undefined,
    },
    !isSearchPending
  );
  const total = isSearchPending ? undefined : assignmentsQuery.data?.total;
  const isPageOutOfRange = usePageGuard({
    page,
    pageSize,
    total,
    isFetching: assignmentsQuery.isFetching,
    setPage,
  });
  const isLoading =
    isSearchPending || cohortsQuery.isLoading || assignmentsQuery.isLoading || isPageOutOfRange;
  const hasError = cohortsQuery.isError || (!isSearchPending && assignmentsQuery.isError);

  const handleRetry = () => {
    if (cohortsQuery.isError) cohortsQuery.refetch();
    else assignmentsQuery.refetch();
  };

  const [assignmentToDelete, setAssignmentToDelete] = useState<AssignmentListItem | null>(null);
  const deleteMutation = useDeleteAssignment();

  const handleCreate = () => {
    navigate(`/assignments/create?${createQueryParams({ cohort: cohortId })}`);
  };

  const handleOpenDelete = (assignment: AssignmentListItem) => {
    deleteMutation.reset();
    setAssignmentToDelete(assignment);
  };

  const handleClose = () => setAssignmentToDelete(null);

  const handleDelete = () => {
    if (!assignmentToDelete || deleteMutation.isPending) return;
    deleteMutation.mutate(assignmentToDelete.id, { onSuccess: handleClose });
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Assignments</PageHeader.Title>
          <PageHeader.Description>
            Track your coursework progress and submissions
          </PageHeader.Description>
        </div>
        <PageHeader.Action>
          <Button className="w-41.25" disabled={!cohortId} onClick={handleCreate}>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Assignment</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <Card.Header className="flex h-18.75 items-center justify-between px-5">
          <Card.Title count={total ?? 0}>Assignments</Card.Title>
          <div className="flex items-center gap-2.5">
            <SearchInput
              value={filters.search}
              onChange={filters.setSearch}
              placeholder="Search by title"
            />
            <CohortFilter value={cohortId} onChange={filters.setCohort} cohorts={cohorts} />
          </div>
        </Card.Header>
        <Card.Body>
          {hasError ? (
            <ErrorState title="Assignments could not be loaded." onRetry={handleRetry} />
          ) : (
            <AssignmentsTable
              assignments={assignmentsQuery.data?.items ?? []}
              cohorts={cohorts}
              isLoading={isLoading}
              isSearching={debouncedQuery !== ''}
              onDelete={handleOpenDelete}
            />
          )}
        </Card.Body>
        {!isLoading && !hasError && (
          <Card.Footer>
            <Pagination
              currentPage={filters.page}
              pageSize={filters.pageSize}
              totalCount={total ?? 0}
              onPageChange={filters.setPage}
              onPageSizeChange={filters.setPageSize}
            />
          </Card.Footer>
        )}
      </Card>

      <Toast isOpen={isCreated} title="Assignment created" onOpenChange={setIsCreated} />
      <ConfirmDialog
        isOpen={assignmentToDelete !== null}
        title="Delete Assignment"
        description={`Delete "${assignmentToDelete?.title}"? This can't be undone.`}
        confirmLabel="Delete"
        isPending={deleteMutation.isPending}
        error={deleteMutation.error}
        onConfirm={handleDelete}
        onClose={handleClose}
      />
    </div>
  );
}
