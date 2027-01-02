import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { ErrorState } from '@/components/ErrorState';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/SearchInput';
import { Toast } from '@/components/Toast';
import { useDebounce } from '@/hooks/useDebounce';
import { useListFilters } from '@/hooks/useListFilters';
import { useDeleteOrganization, useGetOrganizations } from '@/hooks/useOrganizations';
import { usePageGuard } from '@/hooks/usePageGuard';
import { useToast } from '@/hooks/useToast';
import type { Organization } from '@/types/organization.types';
import { OrganizationFormDialog } from './components/OrganizationFormDialog';
import { OrganizationsTable } from './components/OrganizationsTable';

export function OrganizationsPage() {
  const [form, setForm] = useState<{ organization: Organization | null } | null>(null);
  const [organizationToDelete, setOrganizationToDelete] = useState<Organization | null>(null);
  const deleteMutation = useDeleteOrganization();
  const { toast, showToast, hideToast } = useToast();
  const filters = useListFilters();
  const { search, page, pageSize, setPage } = filters;
  const query = search.trim();
  const debouncedQuery = useDebounce(query, 400);
  const isSearchPending = query !== debouncedQuery;

  const organizationsQuery = useGetOrganizations(
    { offset: (page - 1) * pageSize, limit: pageSize, query: debouncedQuery || undefined },
    !isSearchPending
  );
  const total = isSearchPending ? undefined : organizationsQuery.data?.total;
  const isPageOutOfRange = usePageGuard({
    page,
    pageSize,
    total,
    isFetching: organizationsQuery.isFetching,
    setPage,
  });
  const isLoading = isSearchPending || organizationsQuery.isLoading || isPageOutOfRange;
  const hasError = !isSearchPending && organizationsQuery.isError;

  const handleOpenDelete = (organization: Organization) => {
    deleteMutation.reset();
    setOrganizationToDelete(organization);
  };

  const handleDelete = () => {
    if (!organizationToDelete || deleteMutation.isPending) return;
    deleteMutation.mutate(organizationToDelete.id, {
      onSuccess: () => {
        setOrganizationToDelete(null);
        showToast('Organization deleted', organizationToDelete.name);
      },
    });
  };

  const handleSaved = (name: string) => {
    setForm(null);
    showToast(form?.organization ? 'Organization updated' : 'Organization created', name);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Organization</PageHeader.Title>
          <PageHeader.Description>Manage and update organization</PageHeader.Description>
        </div>
        <PageHeader.Action>
          <Button onClick={() => setForm({ organization: null })}>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Organization</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <Card.Header className="flex h-18.75 items-center justify-between px-5">
          <Card.Title count={total ?? 0}>Organizations</Card.Title>
          <SearchInput
            value={search}
            onChange={filters.setSearch}
            placeholder="Search by name"
            className="[&_svg]:h-4"
          />
        </Card.Header>
        <Card.Body>
          {hasError ? (
            <ErrorState
              title="Organizations could not be loaded."
              onRetry={() => void organizationsQuery.refetch()}
            />
          ) : (
            <OrganizationsTable
              organizations={organizationsQuery.data?.items ?? []}
              isLoading={isLoading}
              isSearching={debouncedQuery !== ''}
              onEdit={(organization) => setForm({ organization })}
              onDelete={handleOpenDelete}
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
        <OrganizationFormDialog
          organization={form.organization}
          onClose={() => setForm(null)}
          onSaved={handleSaved}
        />
      )}

      <ConfirmDialog
        isOpen={organizationToDelete !== null}
        title="Delete Organization"
        description={`Delete "${organizationToDelete?.name}"? This can't be undone. The effect on linked students and courses is unknown.`}
        confirmLabel="Delete"
        isPending={deleteMutation.isPending}
        error={deleteMutation.error}
        onConfirm={handleDelete}
        onClose={() => setOrganizationToDelete(null)}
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
