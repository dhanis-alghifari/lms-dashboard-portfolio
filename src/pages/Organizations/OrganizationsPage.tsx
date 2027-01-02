import { useState } from 'react';
import { Button } from '@/components/Button';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import type { Organization } from '@/types/organization.types';
import { OrganizationFormDialog } from './components/OrganizationFormDialog';
import { OrganizationsTable } from './components/OrganizationsTable';
import { PREVIEW_ORGANIZATIONS } from './constants/organizations.preview';

export function OrganizationsPage() {
  const [form, setForm] = useState<{ organization: Organization | null } | null>(null);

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
      <OrganizationsTable
        organizations={PREVIEW_ORGANIZATIONS}
        isLoading={false}
        isSearching={false}
        onEdit={(organization) => setForm({ organization })}
        onDelete={(organization) => console.log('Delete', organization.name)}
      />
      {form && (
        <OrganizationFormDialog
          organization={form.organization}
          onClose={() => setForm(null)}
          onSaved={() => setForm(null)}
        />
      )}
    </div>
  );
}
