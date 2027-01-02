import { Link } from 'react-router';
import { Table } from '@/components/Table';
import { SECTION_COLUMNS } from '../constants/courses.constants';
import { useGetSectionModuleCounts } from '../hooks/useCourseContent';
import type { CourseSection } from '../types/courses.types';
import { ContentRowActions } from './ContentRowActions';
import { ModuleCount } from './ModuleCount';

interface SectionsTableProps {
  courseId: string;
  sections: CourseSection[];
  total: number;
  isLoading: boolean;
  onEdit: (section: CourseSection) => void;
  onMove: (section: CourseSection, toPosition: number) => void;
  onDelete: (section: CourseSection) => void;
}

export function SectionsTable({
  courseId,
  sections,
  total,
  isLoading,
  onEdit,
  onMove,
  onDelete,
}: SectionsTableProps) {
  const moduleCounts = useGetSectionModuleCounts(courseId, sections);

  const renderRows = () => {
    if (isLoading) return <Table.Skeleton columns={SECTION_COLUMNS} rowCount={2} />;
    if (sections.length === 0) {
      return (
        <Table.Empty
          colSpan={SECTION_COLUMNS.length}
          message="No sections yet. Create a section to start adding lessons."
        />
      );
    }
    return sections.map((section) => (
      <Table.Row key={section.position} className="h-13.25">
        <Table.Cell>{section.position}</Table.Cell>
        <Table.Cell className="truncate">
          <Link
            to={`/courses/${courseId}/sections/${section.position}`}
            className="hover:text-primary"
          >
            {section.name}
          </Link>
        </Table.Cell>
        <Table.Cell>
          <ModuleCount totals={moduleCounts.get(section.position)} />
        </Table.Cell>
        <Table.Cell className="text-right">
          <ContentRowActions
            itemName={section.name}
            position={section.position}
            total={total}
            onEdit={() => onEdit(section)}
            onMove={(toPosition) => onMove(section, toPosition)}
            onDelete={() => onDelete(section)}
          />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table>
      <Table.Header columns={SECTION_COLUMNS} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
