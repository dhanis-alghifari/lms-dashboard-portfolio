import { Table } from '@/components/Table';
import { useTableSort } from '@/hooks/useTableSort';
import type { Organization } from '@/types/organization.types';
import { formatWibLongDate } from '@/utils/wibDate';
import { ORGANIZATION_COLUMNS } from '../constants/organizations.constants';
import { OrganizationRowActions } from './OrganizationRowActions';

interface OrganizationsTableProps {
  organizations: Organization[];
  isLoading: boolean;
  isSearching: boolean;
  onEdit: (organization: Organization) => void;
  onDelete: (organization: Organization) => void;
}

export function OrganizationsTable({
  organizations,
  isLoading,
  isSearching,
  onEdit,
  onDelete,
}: OrganizationsTableProps) {
  const { sortedRows, sort, toggleSort } = useTableSort(organizations, {
    name: ({ name }) => name,
    createdAt: ({ createdAt }) => createdAt,
  });

  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={ORGANIZATION_COLUMNS} />;
    if (organizations.length === 0) {
      const message = isSearching ? 'No organizations match your search' : 'No organizations yet';
      return <Table.Empty colSpan={ORGANIZATION_COLUMNS.length} message={message} />;
    }
    // Keep the first click ascending while the initial view shows names descending.
    const rows = sort
      ? sortedRows
      : organizations.toSorted((a, b) =>
          b.name.localeCompare(a.name, 'en', { numeric: true, sensitivity: 'base' })
        );
    return rows.map((organization) => (
      <Table.Row key={organization.id} className="h-13.25">
        <Table.Cell>
          <p className="truncate">{organization.name}</p>
        </Table.Cell>
        <Table.Cell>{formatWibLongDate(organization.createdAt)}</Table.Cell>
        <Table.Cell className="text-right">
          <OrganizationRowActions organization={organization} onEdit={onEdit} onDelete={onDelete} />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table className="min-w-128">
      <Table.Header
        columns={ORGANIZATION_COLUMNS}
        sort={sort ?? { key: 'name', direction: 'desc' }}
        onSort={toggleSort}
      />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
