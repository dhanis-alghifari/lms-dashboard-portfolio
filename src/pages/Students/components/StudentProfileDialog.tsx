import { VisuallyHidden } from 'radix-ui';
import { Avatar } from '@/components/Avatar';
import { Card } from '@/components/Card';
import { Dialog } from '@/components/Dialog';
import { Icon } from '@/components/icons';
import { StatusPill } from '@/components/StatusPill';
import { toWibDateKey } from '@/utils/wibDate';
import type { StudentListItem } from '../types/students.types';
import { StudentSessionCalendar } from './StudentSessionCalendar';

interface StudentProfileDialogProps {
  student: StudentListItem;
  onClose: () => void;
}

// The API sends neither a country nor a learning status, so both only appear with sample data.
const NOT_AVAILABLE = '-';

export function StudentProfileDialog({ student, onClose }: StudentProfileDialogProps) {
  const enrolledOn = student.enrolledAt ? toWibDateKey(student.enrolledAt) : NOT_AVAILABLE;
  const details = [
    { label: 'Student ID', value: student.studentId, icon: <Icon.IdCard /> },
    { label: 'Country', value: student.country ?? NOT_AVAILABLE, icon: <Icon.Location /> },
    { label: 'Enrolled', value: `Enrolled At ${enrolledOn}`, icon: <Icon.Calendar /> },
    { label: 'Cohort', value: student.organizationName, icon: <Icon.Briefcase /> },
  ];

  return (
    <Dialog open onOpenChange={onClose}>
      <Dialog.Content maxWidth="max-w-200" className="rounded-xl">
        <Dialog.Close />
        <div className="flex flex-col items-center gap-3.5 pt-9 pb-9">
          <Avatar
            initials={student.initials}
            src={student.avatarUrl}
            alt={student.name}
            className="mb-1.5 size-24 text-4xl font-semibold"
          />
          {student.learningStatus && <StatusPill variant={student.learningStatus} />}
          <div className="flex items-center gap-1">
            <Dialog.Title className="text-center leading-7 tracking-normal wrap-anywhere">
              {student.name}
            </Dialog.Title>
            {/* Students can only join through an invitation sent to their email address. */}
            <span role="img" aria-label="Verified email" title="Verified email">
              <Icon.Verified className="text-live-session size-5" />
            </span>
          </div>
          <dl className="flex flex-wrap justify-center gap-x-4.5 gap-y-2 text-sm">
            {details.map(({ label, value, icon }) => (
              <div key={label} title={label} className="flex items-center gap-1.5">
                <dt className="text-muted-foreground">
                  {icon}
                  <VisuallyHidden.Root>{label}</VisuallyHidden.Root>
                </dt>
                <dd className="wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Card>
          <Card.Header className="flex h-14 items-center px-5">
            <h2 className="text-base font-semibold tracking-[-0.4px]">
              Course Calendar &amp; Session Logs
            </h2>
          </Card.Header>
          <StudentSessionCalendar student={student} />
        </Card>
      </Dialog.Content>
    </Dialog>
  );
}
