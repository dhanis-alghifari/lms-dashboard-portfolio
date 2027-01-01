import { Table } from '@/components/Table';
import { useTableSort } from '@/hooks/useTableSort';
import { formatDuration } from '@/utils/formatDuration';
import { MODULE_COLUMNS } from '../constants/courses.constants';
import type { CourseModule } from '../types/courses.types';
import { ContentRowActions } from './ContentRowActions';
import { WatchLink } from './WatchLink';

interface ModulesTableProps {
  modules: CourseModule[];
  total: number;
  isLoading: boolean;
  onEdit: (module: CourseModule) => void;
  onMove: (module: CourseModule, toPosition: number) => void;
  onDelete: (module: CourseModule) => void;
}

export function ModulesTable({
  modules,
  total,
  isLoading,
  onEdit,
  onMove,
  onDelete,
}: ModulesTableProps) {
  const { sortedRows, sort, toggleSort } = useTableSort(
    modules,
    {
      position: ({ position }) => position,
      title: ({ title }) => title,
      type: ({ type }) => type,
      duration: ({ durationSeconds }) => durationSeconds ?? 0,
      preview: ({ videoUrl }) => (videoUrl ? 0 : 1),
    },
    { key: 'position', direction: 'asc' }
  );

  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={MODULE_COLUMNS} rowCount={5} />;
    if (modules.length === 0) {
      return (
        <Table.Empty
          colSpan={MODULE_COLUMNS.length}
          message="No modules yet. Create a module to add the first video lesson."
        />
      );
    }
    return sortedRows.map((module) => (
      <Table.Row key={module.position}>
        <Table.Cell>{module.position}</Table.Cell>
        <Table.Cell>
          <p className="truncate font-medium">{module.title}</p>
          <p className="text-muted-foreground truncate">{module.description}</p>
        </Table.Cell>
        <Table.Cell>{module.type}</Table.Cell>
        <Table.Cell>{formatDuration(module.durationSeconds)}</Table.Cell>
        <Table.Cell>
          <WatchLink module={module} />
        </Table.Cell>
        <Table.Cell className="text-right">
          <ContentRowActions
            itemName={module.title}
            position={module.position}
            total={total}
            onEdit={() => onEdit(module)}
            onMove={(toPosition) => onMove(module, toPosition)}
            onDelete={() => onDelete(module)}
          />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table className="min-w-200">
      <Table.Header columns={MODULE_COLUMNS} sort={sort} onSort={toggleSort} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
