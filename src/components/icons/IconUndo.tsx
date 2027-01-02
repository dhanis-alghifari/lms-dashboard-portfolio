import { cn } from '@/utils/cn';

interface IconUndoProps {
  className?: string;
}

export function IconUndo({ className }: IconUndoProps) {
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
        d="M6 9.5L2.5 6L6 2.5M2.5 6H9.5A3.75 3.75 0 0 1 9.5 13.5H7.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
