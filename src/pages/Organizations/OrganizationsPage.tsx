import { PageHeader } from '@/components/PageHeader';
import { OrganizationRowActions } from './components/OrganizationRowActions';
import { PREVIEW_ORGANIZATIONS } from './constants/organizations.preview';

export function OrganizationsPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Organization</PageHeader.Title>
          <PageHeader.Description>Manage and update organization</PageHeader.Description>
        </div>
      </PageHeader>
      <OrganizationRowActions
        organization={PREVIEW_ORGANIZATIONS[0]}
        onEdit={(organization) => console.log('Edit', organization.name)}
        onDelete={(organization) => console.log('Delete', organization.name)}
      />
    </div>
  );
}
