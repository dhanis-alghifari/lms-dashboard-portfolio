import { Badge } from '@/components/Badge';
import { Table } from '@/components/Table';
import type { LiveSession } from '@/types/liveSession.types';
import type { OrganizationItem } from '@/types/organization.types';
import { formatWibTime, toWibDateKey } from '@/utils/wibDate';
import { LIVE_SESSION_COLUMNS } from '../constants/liveSessions.constants';

interface LiveSessionsTableProps {
  sessions: LiveSession[];
  cohorts: OrganizationItem[];
  isLoading: boolean;
  isSearching: boolean;
}

export function LiveSessionsTable({
  sessions,
  cohorts,
  isLoading,
  isSearching,
}: LiveSessionsTableProps) {
  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={LIVE_SESSION_COLUMNS} />;
    if (sessions.length === 0) {
      const message = isSearching
        ? 'No live sessions match your search'
        : 'No live sessions for this cohort yet';
      return <Table.Empty colSpan={LIVE_SESSION_COLUMNS.length} message={message} />;
    }
    return sessions.map((session) => (
      <Table.Row key={session.id}>
        <Table.Cell>
          <p className="truncate font-medium">{session.title}</p>
          <p className="text-muted-foreground truncate">{session.description}</p>
        </Table.Cell>
        <Table.Cell>
          <Badge>{cohorts.find(({ id }) => id === session.organizationId)?.name ?? '-'}</Badge>
        </Table.Cell>
        <Table.Cell>{toWibDateKey(session.startAt)}</Table.Cell>
        <Table.Cell>{formatWibTime(session.startAt)}</Table.Cell>
        <Table.Cell>{formatWibTime(session.endAt)}</Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table className="min-w-225">
      <Table.Header columns={LIVE_SESSION_COLUMNS} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
