import { Tabs } from 'radix-ui';
import { cn } from '@/utils/cn';
import type { StudentStatus } from '../types/students.types';

interface StudentsTabsProps {
  activeStatus: StudentStatus;
  onStatusChange: (status: StudentStatus) => void;
}

const TABS = [
  { value: 'enrolled', label: 'Enrolled' },
  { value: 'pending', label: 'Pending' },
];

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
      <Tabs.List className="border-line flex h-10.75 gap-8 border-b">
        {TABS.map(({ value, label }) => (
          <Tabs.Trigger
            key={value}
            value={value}
            className={cn(
              'flex h-10.5 cursor-pointer items-center border-b-2 border-transparent text-sm font-medium transition-colors',
              'text-muted-foreground hover:text-foreground',
              'data-[state=active]:border-primary data-[state=active]:text-primary'
            )}
          >
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}
