import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { CohortFilter } from '@/components/CohortFilter';
import { ErrorState } from '@/components/ErrorState';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/SearchInput';
import { Toast } from '@/components/Toast';
import { useActiveCohort } from '@/hooks/useActiveCohort';
import { useDebounce } from '@/hooks/useDebounce';
import { useListFilters } from '@/hooks/useListFilters';
import { useGetLiveSessions } from '@/hooks/useLiveSessions';
import { usePageGuard } from '@/hooks/usePageGuard';
import { useToast } from '@/hooks/useToast';
import type { NewLiveSession } from '@/types/liveSession.types';
import { createQueryParams } from '@/utils/queryParams';
import { toWibDateKey } from '@/utils/wibDate';
import { CreateLiveSessionDialog } from './components/CreateLiveSessionDialog';
import { LiveSessionsTable } from './components/LiveSessionsTable';

export function LiveSessionsPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [schedulePath, setSchedulePath] = useState('/schedule');
  const { toast, showToast, hideToast } = useToast();
  const filters = useListFilters();
  const { search, page, pageSize, setPage } = filters;
  const cohortsQuery = useActiveCohort(filters.cohort);
  const { cohorts, cohortId } = cohortsQuery;

  const query = search.trim();
  const debouncedQuery = useDebounce(query, 400);
  const isSearchPending = query !== debouncedQuery;

  const sessionsQuery = useGetLiveSessions(
    {
      organizationId: cohortId,
      offset: (page - 1) * pageSize,
      limit: pageSize,
      query: debouncedQuery || undefined,
    },
    !isSearchPending
  );
  const total = isSearchPending ? undefined : sessionsQuery.data?.total;
  const isPageOutOfRange = usePageGuard({
    page,
    pageSize,
    total,
    isFetching: sessionsQuery.isFetching,
    setPage,
  });
  const isLoading =
    isSearchPending || cohortsQuery.isLoading || sessionsQuery.isLoading || isPageOutOfRange;
  const hasError = cohortsQuery.isError || (!isSearchPending && sessionsQuery.isError);

  const handleRetry = () => {
    if (cohortsQuery.isError) void cohortsQuery.refetch();
    else void sessionsQuery.refetch();
  };

  const handleCreated = ({ title, organizationId, startAt }: NewLiveSession) => {
    const month = toWibDateKey(startAt).slice(0, 7);
    setSchedulePath(`/schedule?${createQueryParams({ month, cohort: organizationId })}`);
    // The new session can belong to another cohort, so the list moves there to reveal it.
    filters.updateFilters({ cohort: organizationId, search: '' });
    showToast('Live session created', title);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Live Sessions</PageHeader.Title>
          <PageHeader.Description>Manage and update live sessions</PageHeader.Description>
        </div>
        <PageHeader.Action>
          <Button
            className="cursor-pointer"
            disabled={cohorts.length === 0}
            onClick={() => setIsCreateOpen(true)}
          >
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Live Session</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <Card.Header className="flex h-19 items-center justify-between px-5">
          <h2 className="text-foreground text-base font-semibold">
            Live Sessions{' '}
            <span className="text-muted-foreground text-sm font-normal">({total ?? 0})</span>
          </h2>
          <div className="flex items-center gap-2.5">
            <SearchInput
              value={search}
              onChange={filters.setSearch}
              placeholder="Search by title"
            />
            <CohortFilter value={cohortId} onChange={filters.setCohort} cohorts={cohorts} />
          </div>
        </Card.Header>

        <Card.Body>
          {hasError ? (
            <ErrorState title="Live sessions could not be loaded." onRetry={handleRetry} />
          ) : (
            <LiveSessionsTable
              sessions={sessionsQuery.data?.items ?? []}
              cohorts={cohorts}
              isLoading={isLoading}
              isSearching={debouncedQuery !== ''}
            />
          )}
        </Card.Body>

        {!isLoading && !hasError && (
          <Card.Footer>
            <Pagination
              currentPage={page}
              pageSize={pageSize}
              totalCount={total ?? 0}
              onPageChange={setPage}
              onPageSizeChange={filters.setPageSize}
            />
          </Card.Footer>
        )}
      </Card>

      {isCreateOpen && (
        <CreateLiveSessionDialog
          cohorts={cohorts}
          onClose={() => setIsCreateOpen(false)}
          onCreated={handleCreated}
        />
      )}

      <Toast
        isOpen={toast.isOpen}
        onOpenChange={hideToast}
        title={toast.title}
        description={toast.description}
        variant={toast.variant}
        action={{ label: 'View in Schedule', to: schedulePath }}
        duration={8000}
      />
    </div>
  );
}
