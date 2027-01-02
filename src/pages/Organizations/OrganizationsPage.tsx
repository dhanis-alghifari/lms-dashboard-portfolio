import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/SearchInput';
import { Toast } from '@/components/Toast';
import { useListFilters } from '@/hooks/useListFilters';
import { useToast } from '@/hooks/useToast';
import type { Organization } from '@/types/organization.types';
import { OrganizationFormDialog } from './components/OrganizationFormDialog';
import { OrganizationsTable } from './components/OrganizationsTable';
import { PREVIEW_ORGANIZATIONS } from './constants/organizations.preview';

export function OrganizationsPage() {
  const [form, setForm] = useState<{ organization: Organization | null } | null>(null);
  const [organizationToDelete, setOrganizationToDelete] = useState<Organization | null>(null);
  const { toast, showToast, hideToast } = useToast();
  const filters = useListFilters();
  const organizations = PREVIEW_ORGANIZATIONS.slice(0, 2);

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
          <Card.Title count={organizations.length}>Organizations</Card.Title>
          <SearchInput
            value={filters.search}
            onChange={filters.setSearch}
            placeholder="Search by name"
            className="[&_svg]:h-4"
          />
        </Card.Header>
        <Card.Body>
          <OrganizationsTable
            organizations={organizations}
            isLoading={false}
            isSearching={false}
            onEdit={(organization) => setForm({ organization })}
            onDelete={setOrganizationToDelete}
          />
        </Card.Body>
        <Card.Footer>
          <Pagination
            currentPage={filters.page}
            pageSize={filters.pageSize}
            totalCount={organizations.length}
            onPageChange={filters.setPage}
            onPageSizeChange={filters.setPageSize}
          />
        </Card.Footer>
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
        description={`Delete "${organizationToDelete?.name}"? This can't be undone.`}
        confirmLabel="Delete"
        isPending={false}
        error={null}
        onConfirm={() => setOrganizationToDelete(null)}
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
