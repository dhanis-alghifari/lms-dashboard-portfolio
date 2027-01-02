import { cn } from '@/utils/cn';

interface IconCaretLeftProps {
  className?: string;
}

export function IconCaretLeft({ className }: IconCaretLeftProps) {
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
        d="M10 13.28L5.65 8.93C5.14 8.42 5.14 7.58 5.65 7.07L10 2.72"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
