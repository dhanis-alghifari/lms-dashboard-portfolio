import { useState, useCallback, useEffect, useMemo } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { PageHeader } from '@/components/PageHeader';
import { Icon } from '@/components/icons';
import { Pagination } from '@/components/pagination';
import { StudentsTabs } from './components/StudentsTabs';
import { StudentsFilters } from './components/StudentFilters';
import { StudentsTable } from './components/StudentsTable';
import { DeleteInvitationDialog } from './components/DeleteInvitationDialog';
import { InviteStudentDialog } from './components/InviteStudentDialog';
import { Toast } from '@/components/Toast';
import { useToast } from '@/hooks/useToast';
import { useDebounce } from '@/hooks/useDebounce';
import { ENROLLED_STUDENT_COLUMNS, PENDING_STUDENT_COLUMNS } from './constants/students.constants';
import {
  useGetEnrolledStudents,
  useGetPendingInvitations,
  useGetOrganizations,
} from './hooks/useStudents';
import { useStudentsFilters } from './hooks/useStudentsFilters';
import type {
  StudentFilterParams,
  StudentInvitationItem,
  StudentListItem,
} from './types/students.types';

export function StudentsPage() {
  const [isInviteOpen, setIsInviteOpen] = useState<boolean>(false);
  const [invitationToDelete, setInvitationToDelete] = useState<StudentInvitationItem | null>(null);
  const { toast, showToast, hideToast } = useToast();
  const {
    currentStatus,
    searchQuery,
    selectedCohort,
    currentPage: activePage,
    pageSize: rowsPerPage,
    setStatus,
    setSearch,
    setCohort,
    setPage,
    setPageSize,
  } = useStudentsFilters();
  const isEnrolledTab = currentStatus === 'enrolled';

  const normalizedSearch = searchQuery.trim();
  const debouncedSearch = useDebounce(normalizedSearch, 400);
  const isSearchPending = normalizedSearch !== debouncedSearch;

  const handleInviteSuccess = useCallback(
    (email: string) => {
      setStatus('pending');
      showToast('Demo invitation saved', `Added to Pending: ${email}`, 'success');
    },
    [setStatus, showToast]
  );

  const handleStatusUpdated = useCallback(
    (student: StudentListItem) => {
      showToast('Demo status saved', `Updated status for ${student.name}`, 'success');
    },
    [showToast]
  );

  const handleDeleteSuccess = useCallback(
    (email: string) => {
      showToast('Demo invitation deleted', `Removed from Pending: ${email}`, 'success');
    },
    [showToast]
  );

  const filterParams: StudentFilterParams = useMemo(
    () => ({
      offset: (activePage - 1) * rowsPerPage,
      limit: rowsPerPage,
      query: debouncedSearch || undefined,
      organizationId: selectedCohort !== 'all' ? selectedCohort : undefined,
    }),
    [activePage, rowsPerPage, debouncedSearch, selectedCohort]
  );

  const enrolledQuery = useGetEnrolledStudents(filterParams, isEnrolledTab && !isSearchPending);
  const pendingQuery = useGetPendingInvitations(filterParams, !isEnrolledTab && !isSearchPending);
  const activeQuery = isEnrolledTab ? enrolledQuery : pendingQuery;

  const {
    data: organizations = [],
    isError: hasOrganizationsError,
    refetch: refetchOrganizations,
  } = useGetOrganizations();

  const { isLoading, isSuccess, isFetching, refetch: refetchStudents } = activeQuery;
  const totalStudentsData = isSearchPending ? 0 : (activeQuery.data?.total ?? 0);
  const lastPage = Math.max(1, Math.ceil(totalStudentsData / rowsPerPage));
  const isPageOutOfRange = !isSearchPending && isSuccess && activePage > lastPage;
  const isStudentsLoading = isSearchPending || isLoading || isPageOutOfRange;
  const hasStudentsError = !isSearchPending && activeQuery.isError;

  useEffect(() => {
    if (isPageOutOfRange && !isFetching) {
      setPage(lastPage);
    }
  }, [isPageOutOfRange, isFetching, lastPage, setPage]);

  const activeColumns = isEnrolledTab ? ENROLLED_STUDENT_COLUMNS : PENDING_STUDENT_COLUMNS;

  const handleRetryStudents = useCallback(() => {
    void refetchStudents();
  }, [refetchStudents]);

  const handleRetryOrganizations = useCallback(() => {
    void refetchOrganizations();
  }, [refetchOrganizations]);

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Students</PageHeader.Title>
          <PageHeader.Description>
            Track student progress and update student profiles
          </PageHeader.Description>
        </div>

        <PageHeader.Action>
          <Button
            variant="primary"
            className="cursor-pointer"
            onClick={() => setIsInviteOpen(true)}
          >
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Invite Student</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <StudentsTabs activeStatus={currentStatus} onStatusChange={setStatus} />

      {hasOrganizationsError && (
        <div className="border-line bg-surface flex items-center justify-between gap-4 rounded-md border px-4 py-3">
          <p className="text-muted-foreground text-sm">
            Organization options could not be loaded.
          </p>
          <Button variant="secondary" onClick={handleRetryOrganizations}>
            <Button.Label>Try Again</Button.Label>
          </Button>
        </div>
      )}

      <Card className="mt-2.5">
        <Card.Header>
          <StudentsFilters
            activeStatus={currentStatus}
            searchValue={searchQuery}
            onSearchChange={setSearch}
            activeCohort={selectedCohort}
            onCohortChange={setCohort}
            itemCount={totalStudentsData}
            cohortOptions={organizations}
          />
        </Card.Header>

        <Card.Body>
          {hasStudentsError ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-3 px-5 text-center">
              <p className="text-foreground text-sm font-medium">
                Student data could not be loaded.
              </p>
              <p className="text-muted-foreground text-xs">
                Check your connection, then try again.
              </p>
              <Button variant="secondary" onClick={handleRetryStudents}>
                <Button.Label>Try Again</Button.Label>
              </Button>
            </div>
          ) : (
            <StudentsTable
              isLoading={isStudentsLoading}
              status={currentStatus}
              columns={activeColumns}
              students={enrolledQuery.data?.items ?? []}
              invitations={pendingQuery.data?.items ?? []}
              onStatusUpdated={handleStatusUpdated}
              onDeleteInvitation={setInvitationToDelete}
            />
          )}
        </Card.Body>

        {!isStudentsLoading && !hasStudentsError && (
          <Card.Footer>
            <Pagination
              currentPage={activePage}
              pageSize={rowsPerPage}
              totalCount={totalStudentsData}
              onPageChange={setPage}
              onPageSizeChange={setPageSize}
            />
          </Card.Footer>
        )}
      </Card>

      <InviteStudentDialog
        isOpen={isInviteOpen}
        onOpenChange={setIsInviteOpen}
        onInviteSuccess={handleInviteSuccess}
      />

      <DeleteInvitationDialog
        invitation={invitationToDelete}
        onClose={() => setInvitationToDelete(null)}
        onDeleteSuccess={handleDeleteSuccess}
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
