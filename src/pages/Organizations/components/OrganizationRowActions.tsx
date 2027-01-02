import { Icon } from '@/components/icons';
import { RowMenu } from '@/components/RowMenu';
import type { Organization } from '@/types/organization.types';

interface OrganizationRowActionsProps {
  organization: Organization;
  onEdit: (organization: Organization) => void;
  onDelete: (organization: Organization) => void;
}

export function OrganizationRowActions({
  organization,
  onEdit,
  onDelete,
}: OrganizationRowActionsProps) {
  return (
    <RowMenu itemName={organization.name}>
      <RowMenu.Item icon={<Icon.Edit />} onSelect={() => onEdit(organization)}>
        Edit
      </RowMenu.Item>
      <RowMenu.Item icon={<Icon.Trash />} isDanger onSelect={() => onDelete(organization)}>
        Delete
      </RowMenu.Item>
    </RowMenu>
  );
}
