import { useState } from 'react';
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
import { useDebounce } from '@/hooks/useDebounce';
import { useListFilters } from '@/hooks/useListFilters';
import { useDeleteLiveSession, useGetLiveSessions } from '@/hooks/useLiveSessions';
import { usePageGuard } from '@/hooks/usePageGuard';
import { useToast } from '@/hooks/useToast';
import type { LiveSession, NewLiveSession } from '@/types/liveSession.types';
import { createQueryParams } from '@/utils/queryParams';
import { toWibDateKey } from '@/utils/wibDate';
import { LiveSessionFormDialog } from './components/LiveSessionFormDialog';
import { LiveSessionsTable } from './components/LiveSessionsTable';

export function LiveSessionsPage() {
  const [form, setForm] = useState<{ session: LiveSession | null } | null>(null);
  const [sessionToDelete, setSessionToDelete] = useState<LiveSession | null>(null);
  const [schedulePath, setSchedulePath] = useState<string | null>(null);
  const deleteMutation = useDeleteLiveSession();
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

  const handleSaved = ({ title, organizationId, startAt }: NewLiveSession) => {
    const month = toWibDateKey(startAt).slice(0, 7);
    setSchedulePath(`/schedule?${createQueryParams({ month, cohort: organizationId })}`);
    // The saved session can belong to another cohort, so the list moves there to reveal it.
    if (!form?.session || organizationId !== cohortId) {
      filters.updateFilters({ cohort: organizationId, search: '' });
    }
    showToast(form?.session ? 'Live session updated' : 'Live session created', title);
  };

  const handleDelete = () => {
    if (!sessionToDelete || deleteMutation.isPending) return;
    deleteMutation.mutate(sessionToDelete.id, {
      onSuccess: () => {
        setSessionToDelete(null);
        setSchedulePath(null);
        showToast('Live session deleted', sessionToDelete.title);
      },
    });
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Live Sessions</PageHeader.Title>
          <PageHeader.Description>Manage and update live sessions</PageHeader.Description>
        </div>
        <PageHeader.Action>
          <Button disabled={cohorts.length === 0} onClick={() => setForm({ session: null })}>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Live Session</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <Card.Header className="flex h-18.75 items-center justify-between px-5">
          <Card.Title count={total ?? 0}>Live Sessions</Card.Title>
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
              onEdit={(session) => setForm({ session })}
              onDelete={(session) => {
                deleteMutation.reset();
                setSessionToDelete(session);
              }}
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

      {form && (
        <LiveSessionFormDialog
          session={form.session}
          cohorts={cohorts}
          onClose={() => setForm(null)}
          onSaved={handleSaved}
        />
      )}

      <ConfirmDialog
        isOpen={sessionToDelete !== null}
        title="Delete Live Session"
        description={`Delete "${sessionToDelete?.title}" and its meeting? This can't be undone.`}
        confirmLabel="Delete"
        isPending={deleteMutation.isPending}
        error={deleteMutation.error}
        onConfirm={handleDelete}
        onClose={() => setSessionToDelete(null)}
      />

      <Toast
        isOpen={toast.isOpen}
        onOpenChange={hideToast}
        title={toast.title}
        description={toast.description}
        variant={toast.variant}
        action={schedulePath ? { label: 'View in Schedule', to: schedulePath } : undefined}
        duration={8000}
      />
    </div>
  );
}
