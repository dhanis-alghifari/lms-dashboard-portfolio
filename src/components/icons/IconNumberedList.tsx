import { cn } from '@/utils/cn';

interface IconNumberedListProps {
  className?: string;
}

export function IconNumberedList({ className }: IconNumberedListProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('size-4 shrink-0', className)}
    >
      <path
        d="M7 4H13.5M7 8H13.5M7 12H13.5M2.5 3L3.5 2.5V6.5M2.5 10A1 1 0 0 1 4.25 10.6L2.5 13H4.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
