import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { Dialog } from '@/components/Dialog';
import type { StudentListItem } from '../types/students.types';
import { StudentSessionCalendar } from './StudentSessionCalendar';

interface StudentProfileDialogProps {
  student: StudentListItem;
  onClose: () => void;
}

// Part of the design, but the API has no field for these yet.
const NOT_AVAILABLE = '-';

export function StudentProfileDialog({ student, onClose }: StudentProfileDialogProps) {
  const details = [
    { label: 'Student ID', value: student.studentId },
    { label: 'Status', value: NOT_AVAILABLE },
    { label: 'Country', value: NOT_AVAILABLE },
    { label: 'Enrolled At', value: NOT_AVAILABLE },
    { label: 'Cohort', value: student.organizationName },
  ];

  return (
    <Dialog open onOpenChange={onClose}>
      <Dialog.Content maxWidth="max-w-200">
        <div className="flex justify-end">
          <Dialog.Close />
        </div>
        <div className="flex flex-col items-center gap-5 pb-10">
          <Avatar
            initials={student.initials}
            src={student.avatarUrl}
            alt={student.name}
            className="bg-surface size-24 text-4xl font-semibold"
          />
          <Dialog.Title className="text-center wrap-anywhere">{student.name}</Dialog.Title>
          <dl className="flex flex-wrap justify-center gap-x-4.5 gap-y-2 text-sm">
            {details.map(({ label, value }) => (
              <div key={label} className="flex gap-1.5">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Card>
          <Card.Header className="px-5 py-4">
            <h2 className="text-base font-semibold">Course Calendar &amp; Session Logs</h2>
          </Card.Header>
          <StudentSessionCalendar student={student} />
        </Card>
      </Dialog.Content>
    </Dialog>
  );
}
