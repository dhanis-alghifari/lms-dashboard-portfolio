import { cn } from '@/utils/cn';

interface IconArrowDownProps {
  className?: string;
}

export function IconArrowDown({ className }: IconArrowDownProps) {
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
        d="M8 3.33V12.67M3.33 8L8 12.67L12.67 8"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
