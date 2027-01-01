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
import { ConfirmDialog } from './components/ConfirmDialog';
import { ContentHeader } from './components/ContentHeader';
import { ContentNotFound } from './components/ContentNotFound';
import { ModuleFormDialog } from './components/ModuleFormDialog';
import { ModulesTable } from './components/ModulesTable';
import { SectionFormDialog } from './components/SectionFormDialog';
import {
  useDeleteModule,
  useDeleteOpenSection,
  useGetModules,
  useGetSection,
  useGetSectionTotals,
  useMoveModule,
} from './hooks/useCourseContent';
import { useGetCourse } from './hooks/useCourses';
import type { CourseModule } from './types/courses.types';

export function SectionDetailPage() {
  const { courseId = '', sectionPosition = '' } = useParams();
  const navigate = useNavigate();
  const { toast, showToast, hideToast } = useToast();
  const [moduleForm, setModuleForm] = useState<{ module: CourseModule | null } | null>(null);
  const [moduleToDelete, setModuleToDelete] = useState<CourseModule | null>(null);
  const [isEditSectionOpen, setIsEditSectionOpen] = useState(false);
  const [isDeleteSectionOpen, setIsDeleteSectionOpen] = useState(false);
  const { page, setPage, pageSize, setPageSize, offset, limit, resetPage } = usePagination();

  const address = { courseId, sectionPosition: Number(sectionPosition) };
  const coursePath = `/courses/${courseId}`;
  const courseQuery = useGetCourse(courseId);
  const sectionQuery = useGetSection(address);
  const totalsQuery = useGetSectionTotals(address);
  const modulesQuery = useGetModules(address, { offset, limit });
  const moveMutation = useMoveModule(address);
  const deleteModuleMutation = useDeleteModule(address);
  const deleteSectionMutation = useDeleteOpenSection(courseId);

  const course = courseQuery.data;
  const section = sectionQuery.data;
  const total = modulesQuery.data?.total;
  useBreadcrumbLabel(coursePath, course?.title);
  useBreadcrumbLabel(`${coursePath}/sections/${sectionPosition}`, section?.name);
  usePageGuard({ page, pageSize, total, isFetching: modulesQuery.isFetching, setPage });

  if (isNotFound(courseQuery.error)) {
    return (
      <ContentNotFound title="Course not found" backTo="/courses" backLabel="Back to courses" />
    );
  }
  if (isNotFound(sectionQuery.error)) {
    return (
      <ContentNotFound
        title="Section not found"
        backTo={coursePath}
        backLabel="Back to the course"
      />
    );
  }
  if (courseQuery.isError || sectionQuery.isError) {
    return (
      <ErrorState
        title="The section could not be loaded."
        onRetry={() => {
          void courseQuery.refetch();
          void sectionQuery.refetch();
        }}
      />
    );
  }
  if (!course || !section) return <Skeleton className="h-75 w-full" />;

  const handleMove = (module: CourseModule, toPosition: number) => {
    if (moveMutation.isPending) return;
    moveMutation.mutate(
      { from: module.position, to: toPosition },
      { onError: (error) => showToast('Module was not moved', error.message, 'error') }
    );
  };

  const handleDeleteModule = () => {
    if (!moduleToDelete || deleteModuleMutation.isPending) return;
    deleteModuleMutation.mutate(moduleToDelete, {
      onSuccess: () => {
        setModuleToDelete(null);
        showToast('Module deleted', moduleToDelete.title);
      },
    });
  };

  const handleDeleteSection = () => {
    if (deleteSectionMutation.isPending) return;
    deleteSectionMutation.mutate(section, {
      // The next section takes over this address, so Back must not return here.
      onSuccess: () => void navigate(coursePath, { replace: true }),
    });
  };

  return (
    <div className="flex flex-col gap-7.5">
      <ContentHeader
        title={section.name}
        course={course}
        totals={totalsQuery.data}
        updatedAt={section.updatedAt}
        actions={
          <>
            <Button
              variant="secondary"
              className="bg-line hover:bg-line/70 cursor-pointer"
              onClick={() => setIsEditSectionOpen(true)}
            >
              <Button.Label>Edit Section</Button.Label>
            </Button>
            <Button
              className="text-error hover:bg-error/10 cursor-pointer bg-transparent shadow-none"
              onClick={() => {
                deleteSectionMutation.reset();
                setIsDeleteSectionOpen(true);
              }}
            >
              <Button.Label>Delete Section</Button.Label>
            </Button>
          </>
        }
      />

      <Card>
        <CardTitleBar
          title="Modules"
          count={total ?? 0}
          createLabel="Create Module"
          onCreate={() => setModuleForm({ module: null })}
        />
        {modulesQuery.isError ? (
          <ErrorState
            title="Modules could not be loaded."
            onRetry={() => void modulesQuery.refetch()}
          />
        ) : (
          <ModulesTable
            modules={modulesQuery.data?.items ?? []}
            total={total ?? 0}
            isLoading={modulesQuery.isLoading}
            onEdit={(module) => setModuleForm({ module })}
            onMove={handleMove}
            onDelete={(module) => {
              deleteModuleMutation.reset();
              setModuleToDelete(module);
            }}
          />
        )}
        <Card.Footer>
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

      {moduleForm && (
        <ModuleFormDialog
          address={address}
          module={moduleForm.module}
          onClose={() => setModuleForm(null)}
          onSaved={showToast}
        />
      )}

      {isEditSectionOpen && (
        <SectionFormDialog
          courseId={courseId}
          section={section}
          onClose={() => setIsEditSectionOpen(false)}
          onSaved={showToast}
        />
      )}

      <ConfirmDialog
        isOpen={moduleToDelete !== null}
        title="Delete Module"
        description={`Delete "${moduleToDelete?.title}"? This can't be undone.`}
        confirmLabel="Delete"
        isPending={deleteModuleMutation.isPending}
        error={deleteModuleMutation.error}
        onConfirm={handleDeleteModule}
        onClose={() => setModuleToDelete(null)}
      />

      <ConfirmDialog
        isOpen={isDeleteSectionOpen}
        title="Delete Section"
        description={`Delete "${section.name}" and all of its modules? This can't be undone.`}
        confirmLabel="Delete"
        isPending={deleteSectionMutation.isPending}
        error={deleteSectionMutation.error}
        onConfirm={handleDeleteSection}
        onClose={() => setIsDeleteSectionOpen(false)}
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
