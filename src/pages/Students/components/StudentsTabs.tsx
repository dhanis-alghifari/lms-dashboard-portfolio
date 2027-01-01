import { Tabs } from 'radix-ui';
import { cn } from '@/utils/cn';
import type { StudentStatus } from '../types/students.types';

interface StudentsTabsProps {
  activeStatus: StudentStatus;
  onStatusChange: (status: StudentStatus) => void;
}

export function StudentsTabs({ activeStatus, onStatusChange }: StudentsTabsProps) {
  const handleTabChange = (value: string) => {
    if (value === 'pending') {
      onStatusChange('pending');
    } else {
      onStatusChange('enrolled');
    }
  };

  return (
    <Tabs.Root value={activeStatus} onValueChange={handleTabChange} className="w-full">
      <Tabs.List className="border-line flex h-9 gap-8 border-b">
        <Tabs.Trigger
          value="enrolled"
          className={cn(
            'flex h-full cursor-pointer items-center pb-2 text-sm font-medium transition-colors',
            '-mb-px border-b-2 border-transparent',
            'text-muted-foreground hover:text-foreground',
            'data-[state=active]:border-primary data-[state=active]:text-primary'
          )}
        >
          Enrolled
        </Tabs.Trigger>

        <Tabs.Trigger
          value="pending"
          className={cn(
            'flex h-full cursor-pointer items-center pb-2 text-sm font-medium transition-colors',
            '-mb-px border-b-2 border-transparent',
            'text-muted-foreground hover:text-foreground',
            'data-[state=active]:border-primary data-[state=active]:text-primary'
          )}
        >
          Pending
        </Tabs.Trigger>
      </Tabs.List>
    </Tabs.Root>
  );
}
