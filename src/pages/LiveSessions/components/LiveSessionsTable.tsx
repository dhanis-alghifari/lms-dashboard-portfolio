import { Badge } from '@/components/Badge';
import { Table } from '@/components/Table';
import { useTableSort } from '@/hooks/useTableSort';
import type { LiveSession } from '@/types/liveSession.types';
import type { OrganizationItem } from '@/types/organization.types';
import { formatWibTime, isoToWibInput, toWibDateKey } from '@/utils/wibDate';
import { LIVE_SESSION_COLUMNS } from '../constants/liveSessions.constants';
import { LiveSessionRowActions } from './LiveSessionRowActions';

interface LiveSessionsTableProps {
  sessions: LiveSession[];
  cohorts: OrganizationItem[];
  isLoading: boolean;
  isSearching: boolean;
  onEdit: (session: LiveSession) => void;
  onDelete: (session: LiveSession) => void;
}

const getTimeOfDay = (iso: string) => isoToWibInput(iso).slice(11);

export function LiveSessionsTable({
  sessions,
  cohorts,
  isLoading,
  isSearching,
  onEdit,
  onDelete,
}: LiveSessionsTableProps) {
  const getCohortName = ({ organizationId }: LiveSession) =>
    cohorts.find(({ id }) => id === organizationId)?.name ?? '-';
  const { sortedRows, sort, toggleSort } = useTableSort(sessions, {
    title: ({ title }) => title,
    organization: getCohortName,
    date: ({ startAt }) => startAt,
    start: ({ startAt }) => getTimeOfDay(startAt),
    end: ({ endAt }) => getTimeOfDay(endAt),
  });

  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={LIVE_SESSION_COLUMNS} />;
    if (sessions.length === 0) {
      const message = isSearching
        ? 'No live sessions match your search'
        : 'No live sessions for this cohort yet';
      return <Table.Empty colSpan={LIVE_SESSION_COLUMNS.length} message={message} />;
    }
    return sortedRows.map((session) => (
      <Table.Row key={session.id}>
        <Table.Cell>
          <p className="truncate font-medium">{session.title}</p>
          <p className="text-muted-foreground truncate">{session.description}</p>
        </Table.Cell>
        <Table.Cell>
          <Badge>{getCohortName(session)}</Badge>
        </Table.Cell>
        <Table.Cell>{toWibDateKey(session.startAt)}</Table.Cell>
        <Table.Cell>{formatWibTime(session.startAt)}</Table.Cell>
        <Table.Cell>{formatWibTime(session.endAt)}</Table.Cell>
        <Table.Cell className="text-right">
          <LiveSessionRowActions session={session} onEdit={onEdit} onDelete={onDelete} />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table className="min-w-225">
      <Table.Header columns={LIVE_SESSION_COLUMNS} sort={sort} onSort={toggleSort} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
