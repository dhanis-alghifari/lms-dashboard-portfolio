import { cn } from '@/utils/cn';

interface IconImageProps {
  className?: string;
}

export function IconImage({ className }: IconImageProps) {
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
        d="M3.5 2.5H12.5A1 1 0 0 1 13.5 3.5V12.5A1 1 0 0 1 12.5 13.5H3.5A1 1 0 0 1 2.5 12.5V3.5A1 1 0 0 1 3.5 2.5ZM6 7A1 1 0 1 0 6 5A1 1 0 1 0 6 7ZM13.5 10L11.5 8L6 13.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
