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
import { CourseFormDialog } from './components/CourseFormDialog';
import { DeleteCourseDialog } from './components/DeleteCourseDialog';
import { useGetCourses } from './hooks/useCourses';
import type { CourseListItem } from './types/courses.types';

export function CoursesPage() {
  const [form, setForm] = useState<{ course: CourseListItem | null } | null>(null);
  const [courseToDelete, setCourseToDelete] = useState<CourseListItem | null>(null);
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

  const handleSaved = (title: string) => {
    if (form?.course) {
      showToast('Course updated', title);
      return;
    }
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
          <Button onClick={() => setForm({ course: null })}>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Course</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <Card.Header className="flex h-18.75 items-center justify-between px-5">
          <Card.Title count={total ?? 0}>Courses</Card.Title>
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
              onEdit={(course) => setForm({ course })}
              onRemove={setCourseToDelete}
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

      {form && (
        <CourseFormDialog
          course={form.course}
          onClose={() => setForm(null)}
          onSaved={handleSaved}
        />
      )}

      {courseToDelete && (
        <DeleteCourseDialog
          course={courseToDelete}
          onClose={() => setCourseToDelete(null)}
          onDeleted={() => {
            setCourseToDelete(null);
            showToast('Course deleted', courseToDelete.title);
          }}
        />
      )}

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
