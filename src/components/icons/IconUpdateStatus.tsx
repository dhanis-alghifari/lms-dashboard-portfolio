import { cn } from '@/utils/cn';

interface IconUpdateStatusProps {
  className?: string;
}

export function IconUpdateStatus({ className }: IconUpdateStatusProps) {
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
        d="M11 6.33331L8.2 9.13331L7.13333 7.53331L5 9.66665"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.6665 6.33331H10.9998V7.66665"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.00016 14.6666H10.0002C13.3335 14.6666 14.6668 13.3333 14.6668 9.99998V5.99998C14.6668 2.66665 13.3335 1.33331 10.0002 1.33331H6.00016C2.66683 1.33331 1.3335 2.66665 1.3335 5.99998V9.99998C1.3335 13.3333 2.66683 14.6666 6.00016 14.6666Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
