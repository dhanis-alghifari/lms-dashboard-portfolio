import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search by name or email',
  className,
}: SearchInputProps) {
  return (
    <div className={cn('relative flex h-8.5 w-68 items-center', className)}>
      <span className="text-muted-foreground pointer-events-none absolute left-3.25 flex items-center">
        <Icon.Search className="size-[14.66px]" />
      </span>

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'border-input bg-main text-foreground placeholder:text-muted-foreground shadow-soft h-full w-full rounded-md border pr-3 pl-8.25 text-[13px]'
        )}
      />
    </div>
  );
}
