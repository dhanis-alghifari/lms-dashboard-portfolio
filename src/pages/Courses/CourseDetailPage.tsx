import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ErrorState } from '@/components/ErrorState';
import { Pagination } from '@/components/pagination';
import { Skeleton } from '@/components/Skeleton';
import { Toast } from '@/components/Toast';
import { useBreadcrumbLabel } from '@/hooks/useBreadcrumbLabel';
import { usePageGuard } from '@/hooks/usePageGuard';
import { usePagination } from '@/hooks/usePagination';
import { useToast } from '@/hooks/useToast';
import { isNotFound } from '@/services/apiError';
import { CardTitleBar } from './components/CardTitleBar';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { ContentHeader } from './components/ContentHeader';
import { ContentNotFound } from './components/ContentNotFound';
import { CourseFormDialog } from './components/CourseFormDialog';
import { CourseStatusCard } from './components/CourseStatusCard';
import { DeleteCourseDialog } from './components/DeleteCourseDialog';
import { SectionFormDialog } from './components/SectionFormDialog';
import { SectionsTable } from './components/SectionsTable';
import { useDeleteSection, useGetSections, useMoveSection } from './hooks/useCourseContent';
import { useGetCourse, useGetCourseTotals } from './hooks/useCourses';
import type { CourseSection } from './types/courses.types';

export function CourseDetailPage() {
  const { courseId = '' } = useParams();
  const navigate = useNavigate();
  const { toast, showToast, hideToast } = useToast();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [form, setForm] = useState<{ section: CourseSection | null } | null>(null);
  const [sectionToDelete, setSectionToDelete] = useState<CourseSection | null>(null);
  const { page, setPage, pageSize, setPageSize, offset, limit, resetPage } = usePagination();

  const courseQuery = useGetCourse(courseId);
  const totalsQuery = useGetCourseTotals(courseId);
  const sectionsQuery = useGetSections(courseId, { offset, limit });
  const moveMutation = useMoveSection(courseId);
  const deleteMutation = useDeleteSection(courseId);

  const course = courseQuery.data;
  const total = sectionsQuery.data?.total;
  useBreadcrumbLabel(`/courses/${courseId}`, course?.title);
  usePageGuard({ page, pageSize, total, isFetching: sectionsQuery.isFetching, setPage });

  if (isNotFound(courseQuery.error)) {
    return (
      <ContentNotFound title="Course not found" backTo="/courses" backLabel="Back to courses" />
    );
  }
  if (courseQuery.isError) {
    return (
      <ErrorState
        title="The course could not be loaded."
        onRetry={() => void courseQuery.refetch()}
      />
    );
  }
  if (!course) return <Skeleton className="h-75 w-full" />;

  const handleMove = (section: CourseSection, toPosition: number) => {
    if (moveMutation.isPending) return;
    moveMutation.mutate(
      { from: section.position, to: toPosition },
      { onError: (error) => showToast('Section was not moved', error.message, 'error') }
    );
  };

  const handleDelete = () => {
    if (!sectionToDelete || deleteMutation.isPending) return;
    deleteMutation.mutate(sectionToDelete, {
      onSuccess: () => {
        setSectionToDelete(null);
        showToast('Section deleted', sectionToDelete.name);
      },
    });
  };

  return (
    <div className="flex flex-col gap-7.5">
      <ContentHeader
        title={course.title}
        course={course}
        totals={totalsQuery.data}
        updatedAt={course.updatedAt}
        actions={
          <>
            <Button variant="muted" onClick={() => setIsEditOpen(true)}>
              <Button.Label>Edit Course</Button.Label>
            </Button>
            <Button variant="dangerText" onClick={() => setIsDeleteOpen(true)}>
              <Button.Label>Delete Course</Button.Label>
            </Button>
          </>
        }
      />

      <div className="flex gap-7.5">
        <Card className="flex min-w-0 flex-1 flex-col">
          <CardTitleBar
            title="Sections"
            count={total ?? 0}
            createLabel="Create Section"
            onCreate={() => setForm({ section: null })}
          />
          {sectionsQuery.isError ? (
            <ErrorState
              title="Sections could not be loaded."
              onRetry={() => void sectionsQuery.refetch()}
            />
          ) : (
            <SectionsTable
              courseId={courseId}
              sections={sectionsQuery.data?.items ?? []}
              total={total ?? 0}
              isLoading={sectionsQuery.isLoading}
              onEdit={(section) => setForm({ section })}
              onMove={handleMove}
              onDelete={(section) => {
                deleteMutation.reset();
                setSectionToDelete(section);
              }}
            />
          )}
          <Card.Footer className="mt-auto">
            <Pagination
              currentPage={page}
              pageSize={pageSize}
              totalCount={total ?? 0}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                resetPage();
              }}
            />
          </Card.Footer>
        </Card>

        <CourseStatusCard course={course} onChanged={showToast} />
      </div>

      {isEditOpen && (
        <CourseFormDialog
          course={course}
          onClose={() => setIsEditOpen(false)}
          onSaved={(title) => showToast('Course updated', title)}
        />
      )}

      {isDeleteOpen && (
        <DeleteCourseDialog
          course={course}
          onClose={() => setIsDeleteOpen(false)}
          onDeleted={() => void navigate('/courses', { replace: true })}
        />
      )}

      {form && (
        <SectionFormDialog
          courseId={courseId}
          section={form.section}
          onClose={() => setForm(null)}
          onSaved={showToast}
        />
      )}

      <ConfirmDialog
        isOpen={sectionToDelete !== null}
        title="Delete Section"
        description={`Delete "${sectionToDelete?.name}" and all of its modules? This can't be undone.`}
        confirmLabel="Delete"
        isPending={deleteMutation.isPending}
        error={deleteMutation.error}
        onConfirm={handleDelete}
        onClose={() => setSectionToDelete(null)}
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
