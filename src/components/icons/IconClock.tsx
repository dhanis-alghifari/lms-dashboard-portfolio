import { cn } from '@/utils/cn';

interface IconClockProps {
  className?: string;
}

export function IconClock({ className }: IconClockProps) {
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
        d="M8 14.67A6.67 6.67 0 1 0 8 1.33A6.67 6.67 0 0 0 8 14.67ZM8 4.67V8L10.33 9.67"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
