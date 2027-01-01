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
      className={cn('size-3.5 shrink-0', className)}
    >
      <path
        d="M5 6.5L8 3.5L11 6.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 9.5L8 12.5L11 9.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
