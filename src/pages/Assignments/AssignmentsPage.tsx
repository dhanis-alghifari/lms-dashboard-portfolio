import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { CohortFilter } from '@/components/CohortFilter';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/SearchInput';
import { useActiveCohort } from '@/hooks/useActiveCohort';
import { useListFilters } from '@/hooks/useListFilters';
import type { AssignmentListItem } from '@/types/assignment.types';
import { createQueryParams } from '@/utils/queryParams';
import { AssignmentsTable } from './components/AssignmentsTable';
import { PREVIEW_ASSIGNMENTS } from './constants/assignments.preview';

const PREVIEW_TOTAL = 35;

export function AssignmentsPage() {
  const navigate = useNavigate();
  const filters = useListFilters();
  const { cohorts, cohortId, isLoading } = useActiveCohort(filters.cohort);
  const [assignmentToDelete, setAssignmentToDelete] = useState<AssignmentListItem | null>(null);

  const handleCreate = () => {
    navigate(`/assignments/create?${createQueryParams({ cohort: cohortId })}`);
  };

  const handleClose = () => setAssignmentToDelete(null);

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
          <Card.Title count={PREVIEW_TOTAL}>Assignments</Card.Title>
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
          <AssignmentsTable
            assignments={PREVIEW_ASSIGNMENTS}
            cohorts={cohorts}
            isLoading={isLoading}
            isSearching={filters.search.trim() !== ''}
            onDelete={setAssignmentToDelete}
          />
        </Card.Body>
        <Card.Footer>
          <Pagination
            currentPage={filters.page}
            pageSize={filters.pageSize}
            totalCount={PREVIEW_TOTAL}
            onPageChange={filters.setPage}
            onPageSizeChange={filters.setPageSize}
          />
        </Card.Footer>
      </Card>

      <ConfirmDialog
        isOpen={assignmentToDelete !== null}
        title="Delete Assignment"
        description={`Delete "${assignmentToDelete?.title}"? This can't be undone.`}
        confirmLabel="Delete"
        isPending={false}
        error={null}
        onConfirm={handleClose}
        onClose={handleClose}
      />
    </div>
  );
}
