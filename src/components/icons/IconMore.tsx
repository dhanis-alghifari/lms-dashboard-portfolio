import { cn } from '@/utils/cn';

interface IconMoreProps {
  className?: string;
}

export function IconMore({ className }: IconMoreProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('size-4 shrink-0', className)}
    >
      <circle cx="8" cy="3.33" r="1.33" fill="currentColor" />
      <circle cx="8" cy="8" r="1.33" fill="currentColor" />
      <circle cx="8" cy="12.67" r="1.33" fill="currentColor" />
    </svg>
  );
}
