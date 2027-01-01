import { useNavigate } from 'react-router';
import { Icon } from '@/components/icons';
import { RowMenu } from '@/components/RowMenu';
import type { CourseListItem } from '../types/courses.types';

interface CourseRowActionsProps {
  course: CourseListItem;
  onEdit: (course: CourseListItem) => void;
  onRemove: (course: CourseListItem) => void;
}

export function CourseRowActions({ course, onEdit, onRemove }: CourseRowActionsProps) {
  const navigate = useNavigate();

  return (
    <RowMenu itemName={course.title}>
      <RowMenu.Item
        icon={<Icon.EyeOpen className="size-4" />}
        onSelect={() => void navigate(`/courses/${course.id}`)}
      >
        View Course
      </RowMenu.Item>
      <RowMenu.Item icon={<Icon.Edit />} onSelect={() => onEdit(course)}>
        Edit Course
      </RowMenu.Item>
      <RowMenu.Item icon={<Icon.Trash />} isDanger onSelect={() => onRemove(course)}>
        Remove Course
      </RowMenu.Item>
    </RowMenu>
  );
}
