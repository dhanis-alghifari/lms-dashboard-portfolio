import { Icon } from '@/components/icons';
import { RowMenu } from '@/components/RowMenu';
import type { StudentListItem } from '../types/students.types';

interface StudentRowActionsProps {
  student: StudentListItem;
  onViewProfile: (student: StudentListItem) => void;
  onUpdateStatus: (student: StudentListItem) => void;
}

export function StudentRowActions({
  student,
  onViewProfile,
  onUpdateStatus,
}: StudentRowActionsProps) {
  return (
    <RowMenu itemName={student.name}>
      <RowMenu.Item icon={<Icon.User />} onSelect={() => onViewProfile(student)}>
        View Profile
      </RowMenu.Item>
      <RowMenu.Item icon={<Icon.UpdateStatus />} onSelect={() => onUpdateStatus(student)}>
        Update Status
      </RowMenu.Item>
    </RowMenu>
  );
}
