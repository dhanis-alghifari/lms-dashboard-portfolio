import { Link } from 'react-router';
import { Badge } from '@/components/Badge';
import { StatusPill } from '@/components/StatusPill';
import { Table } from '@/components/Table';
import type { AssignmentListItem } from '@/types/assignment.types';
import type { OrganizationItem } from '@/types/organization.types';
import { formatWibDateTime, formatWibLongDate } from '@/utils/wibDate';
import { ASSIGNMENT_COLUMNS } from '../constants/assignments.constants';
import { AssignmentRowActions } from './AssignmentRowActions';

interface AssignmentsTableProps {
  assignments: AssignmentListItem[];
  cohorts: OrganizationItem[];
  isLoading: boolean;
  isSearching: boolean;
  onDelete: (assignment: AssignmentListItem) => void;
}

export function AssignmentsTable({
  assignments,
  cohorts,
  isLoading,
  isSearching,
  onDelete,
}: AssignmentsTableProps) {
  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={ASSIGNMENT_COLUMNS} />;
    if (!assignments.length) {
      const message = isSearching
        ? 'No assignments match your search'
        : 'No assignments for this cohort yet';
      return <Table.Empty colSpan={ASSIGNMENT_COLUMNS.length} message={message} />;
    }

    return assignments.map((assignment) => (
      <Table.Row key={assignment.id}>
        <Table.Cell>
          <Link className="block truncate font-medium" to={`/assignments/${assignment.id}`}>
            {assignment.title}
          </Link>
          <p className="text-muted-foreground truncate">{assignment.shortDescription}</p>
        </Table.Cell>
        <Table.Cell>
          <Badge>
            {cohorts.find((cohort) => cohort.id === assignment.organizationId)?.name ?? '-'}
          </Badge>
        </Table.Cell>
        <Table.Cell>{formatWibLongDate(assignment.availableAt)}</Table.Cell>
        <Table.Cell>{formatWibDateTime(assignment.dueAt)}</Table.Cell>
        <Table.Cell>
          <StatusPill variant={assignment.isPublished ? 'published' : 'unpublished'} />
        </Table.Cell>
        <Table.Cell className="text-right">
          <AssignmentRowActions assignment={assignment} onDelete={onDelete} />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table className="min-w-225">
      <Table.Header columns={ASSIGNMENT_COLUMNS} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
