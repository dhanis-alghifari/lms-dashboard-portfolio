import { cn } from '@/utils/cn';

interface IconCodeProps {
  className?: string;
}

export function IconCode({ className }: IconCodeProps) {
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
        d="M10.5 12L14.5 8L10.5 4M5.5 4L1.5 8L5.5 12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
