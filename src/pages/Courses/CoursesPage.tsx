import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ErrorState } from '@/components/ErrorState';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/SearchInput';
import { Toast } from '@/components/Toast';
import { useDebounce } from '@/hooks/useDebounce';
import { useListFilters } from '@/hooks/useListFilters';
import { usePageGuard } from '@/hooks/usePageGuard';
import { useToast } from '@/hooks/useToast';
import { CoursesTable } from './components/CoursesTable';
import { CreateCourseDialog } from './components/CreateCourseDialog';
import { useGetCourses } from './hooks/useCourses';

export function CoursesPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const { toast, showToast, hideToast } = useToast();
  const { search, page, pageSize, setSearch, setPage, setPageSize } = useListFilters();

  const query = search.trim();
  const debouncedQuery = useDebounce(query, 400);
  const isSearchPending = query !== debouncedQuery;

  const coursesQuery = useGetCourses(
    { offset: (page - 1) * pageSize, limit: pageSize, query: debouncedQuery || undefined },
    !isSearchPending
  );
  const total = isSearchPending ? undefined : coursesQuery.data?.total;
  const isPageOutOfRange = usePageGuard({
    page,
    pageSize,
    total,
    isFetching: coursesQuery.isFetching,
    setPage,
  });
  const isLoading = isSearchPending || coursesQuery.isLoading || isPageOutOfRange;
  const hasError = !isSearchPending && coursesQuery.isError;

  const handleCreated = (title: string) => {
    // A new course can fall outside the active search, so the search is cleared to reveal it.
    setSearch('');
    showToast('Course created', `${title} is saved as unpublished.`);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Courses</PageHeader.Title>
          <PageHeader.Description>
            Manage course content, track progress, and schedule updates
          </PageHeader.Description>
        </div>
        <PageHeader.Action>
          <Button className="cursor-pointer" onClick={() => setIsCreateOpen(true)}>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Course</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <Card.Header className="flex h-19 items-center justify-between px-5">
          <h2 className="text-foreground text-base font-semibold">
            Courses{' '}
            <span className="text-muted-foreground text-sm font-normal">({total ?? 0})</span>
          </h2>
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by title or description"
          />
        </Card.Header>

        <Card.Body>
          {hasError ? (
            <ErrorState
              title="Courses could not be loaded."
              onRetry={() => void coursesQuery.refetch()}
            />
          ) : (
            <CoursesTable
              courses={coursesQuery.data?.items ?? []}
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
              onPageSizeChange={setPageSize}
            />
          </Card.Footer>
        )}
      </Card>

      <CreateCourseDialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={handleCreated}
      />

      <Toast
        isOpen={toast.isOpen}
        onOpenChange={hideToast}
        title={toast.title}
        description={toast.description}
        variant={toast.variant}
      />
    </div>
  );
}
