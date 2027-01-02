import { cn } from '@/utils/cn';

interface IconRedoProps {
  className?: string;
}

export function IconRedo({ className }: IconRedoProps) {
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
        d="M10 9.5L13.5 6L10 2.5M13.5 6H6.5A3.75 3.75 0 0 0 6.5 13.5H8.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
