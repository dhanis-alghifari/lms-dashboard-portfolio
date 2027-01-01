import { cn } from '@/utils/cn';

interface IconCaretRightProps {
  className?: string;
}

export function IconCaretRight({ className }: IconCaretRightProps) {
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
        d="M5.94 13.28L10.29 8.93C10.8 8.42 10.8 7.58 10.29 7.07L5.94 2.72"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
