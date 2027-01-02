import { cn } from '@/utils/cn';

interface IconCheckProps {
  className?: string;
}

export function IconCheck({ className }: IconCheckProps) {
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
        d="M3.33 8.33L6.33 11.33L12.67 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
