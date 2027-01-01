import { DropdownMenu } from 'radix-ui';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/icons';
import { UpdateStatusDialog } from './UpdateStatusDialog';
import type { StudentListItem } from '../types/students.types';
import { useState } from 'react';

interface StudentRowActionsProps {
  student: StudentListItem;
  onStatusUpdated?: (student: StudentListItem) => void;
}
export function StudentRowActions({
  student,
  onStatusUpdated,
}: StudentRowActionsProps) {
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            type="button"
            aria-label={`Actions for ${student.name}`}
            className="text-muted-foreground hover:text-foreground hover:bg-line inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
          >
            <Icon.More className="size-4" />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={4}
            className={cn(
              'border-line bg-main text-foreground z-50 min-w-40 overflow-hidden rounded-lg border p-1 shadow-md'
            )}
          >
            <DropdownMenu.Item
              onClick={() => console.log('View profile:', student.id)}
              className="hover:bg-line text-foreground flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors outline-none"
            >
              <Icon.User className="size-4" />
              <span>View Profile</span>
            </DropdownMenu.Item>
            <DropdownMenu.Item
              onClick={() => setIsUpdateOpen(true)}
              className="hover:bg-line text-foreground flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors outline-none"
            >
              <Icon.UpdateStatus className="size-4" />
              <span>Update Status</span>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <UpdateStatusDialog
        isOpen={isUpdateOpen}
        onOpenChange={setIsUpdateOpen}
        studentId={student.id}
        currentStatus={student.progressStatus}
        onUpdateSuccess={() => onStatusUpdated?.(student)}
      />
    </>
  );
}
