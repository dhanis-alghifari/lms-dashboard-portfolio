import { cn } from '@/utils/cn';

interface IconChevronsUpDownProps {
  className?: string;
}

export function IconChevronsUpDown({ className }: IconChevronsUpDownProps) {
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
        d="M4.67 6L8 2.67L11.33 6M4.67 10L8 13.33L11.33 10"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
