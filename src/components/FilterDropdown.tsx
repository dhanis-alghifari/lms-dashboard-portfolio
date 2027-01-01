import { Select } from 'radix-ui';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/icons';

export interface FilterDropdownProps {
  value: string;
  onValueChange: (value: string) => void;
  children?: React.ReactNode;
}

export function FilterDropdown({ value, onValueChange, children }: FilterDropdownProps) {
  return (
    <Select.Root value={value} onValueChange={onValueChange}>
      {children}
    </Select.Root>
  );
}

export interface FilterDropdownTriggerProps {
  /** Names the filter for screen readers, which otherwise only hear the chosen value. */
  label?: string;
  placeholder?: string;
  className?: string;
}

export function FilterDropdownTrigger({
  label,
  placeholder = 'Select...',
  className,
}: FilterDropdownTriggerProps) {
  return (
    <Select.Trigger
      aria-label={label}
      className={cn(
        'border-input bg-main text-foreground flex h-8.5 w-42 items-center justify-between rounded-md border px-3',
        'text-sm',
        '[&>span[data-placeholder]]:text-muted-foreground',
        className
      )}
    >
      <Select.Value placeholder={placeholder} />
      <Select.Icon className="text-muted-foreground">
        <Icon.ChevronDown className="size-4 shrink-0" />
      </Select.Icon>
    </Select.Trigger>
  );
}

export interface FilterDropdownContentProps {
  children?: React.ReactNode;
  className?: string;
}

export function FilterDropdownContent({ children, className }: FilterDropdownContentProps) {
  return (
    <Select.Portal>
      <Select.Content
        position="popper"
        sideOffset={4}
        className={cn(
          'border-line bg-main text-foreground z-50 min-w-42 overflow-hidden rounded-md border p-1 shadow-md',
          className
        )}
      >
        <Select.Viewport className="p-1">{children}</Select.Viewport>
      </Select.Content>
    </Select.Portal>
  );
}

export interface FilterDropdownItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function FilterDropdownItem({ value, children, className }: FilterDropdownItemProps) {
  return (
    <Select.Item
      value={value}
      className={cn(
        'text-foreground flex cursor-pointer items-center rounded px-2.5 py-1.5 text-sm outline-none',
        'data-[state=checked]:text-primary',
        className
      )}
    >
      <Select.ItemText>{children}</Select.ItemText>
    </Select.Item>
  );
}

FilterDropdown.Trigger = FilterDropdownTrigger;
FilterDropdown.Content = FilterDropdownContent;
FilterDropdown.Item = FilterDropdownItem;
