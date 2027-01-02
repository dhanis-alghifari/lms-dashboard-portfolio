import { Avatar } from '@/components/Avatar';
import { Table, type TableColumn } from '@/components/Table';
import { formatDateTime } from '@/utils/formatDateTime';
import type {
  StudentInvitationItem,
  StudentListItem,
  StudentStatus,
} from '../types/students.types';
import { InvitationRowActions } from './InvitationRowActions';
import { StudentRowActions } from './StudentRowActions';

interface StudentsTableProps {
  isLoading?: boolean;
  status: StudentStatus;
  columns: TableColumn[];
  students: StudentListItem[];
  invitations: StudentInvitationItem[];
  onRevokeInvitation: (invitation: StudentInvitationItem) => void;
  onViewProfile: (student: StudentListItem) => void;
  onUpdateStatus: (student: StudentListItem) => void;
}

export function StudentsTable({
  isLoading = false,
  status,
  columns,
  students,
  invitations,
  onRevokeInvitation,
  onViewProfile,
  onUpdateStatus,
}: StudentsTableProps) {
  const isEnrolled = status === 'enrolled';
  const isEmpty = isEnrolled ? students.length === 0 : invitations.length === 0;

  const renderRows = () => {
    if (isLoading) {
      return <Table.Skeleton columns={columns} />;
    }
    if (isEmpty) {
      const message = isEnrolled ? 'No enrolled students found' : 'No pending invitations found';
      return <Table.Empty colSpan={columns.length} message={message} />;
    }

    if (isEnrolled) {
      return students.map((student) => (
        <Table.Row key={student.id}>
          <Table.Cell>{student.studentId}</Table.Cell>
          <Table.Cell>
            <div className="flex items-center gap-3">
              <Avatar initials={student.initials} src={student.avatarUrl} alt={student.name} />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground truncate text-sm font-medium">{student.name}</span>
                <span className="text-muted-foreground truncate text-sm">{student.email}</span>
              </div>
            </div>
          </Table.Cell>
          <Table.Cell>{student.organizationName}</Table.Cell>
          <Table.Cell className="text-right">
            <StudentRowActions
              student={student}
              onViewProfile={onViewProfile}
              onUpdateStatus={onUpdateStatus}
            />
          </Table.Cell>
        </Table.Row>
      ));
    }

    return invitations.map((invitation) => (
      <Table.Row key={invitation.id} className="h-13.25">
        <Table.Cell className="truncate">{invitation.email}</Table.Cell>
        <Table.Cell>{invitation.organizationName}</Table.Cell>
        <Table.Cell>{formatDateTime(invitation.createdAt)}</Table.Cell>
        <Table.Cell>{formatDateTime(invitation.expiresAt)}</Table.Cell>
        <Table.Cell>
          {invitation.acceptedAt ? formatDateTime(invitation.acceptedAt) : '-'}
        </Table.Cell>
        <Table.Cell className="text-right">
          <InvitationRowActions invitation={invitation} onRevoke={onRevokeInvitation} />
        </Table.Cell>
      </Table.Row>
    ));
  };

  return (
    <Table>
      <Table.Header columns={columns} />
      <Table.Body>{renderRows()}</Table.Body>
    </Table>
  );
}
