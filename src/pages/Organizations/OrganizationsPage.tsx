import { PageHeader } from '@/components/PageHeader';

export function OrganizationsPage() {
  return (
    <PageHeader>
      <div className="flex flex-col gap-2">
        <PageHeader.Title>Organization</PageHeader.Title>
        <PageHeader.Description>Manage and update organization</PageHeader.Description>
      </div>
    </PageHeader>
  );
}
