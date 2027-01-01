import { cn } from '@/utils/cn';

interface IconEditProps {
  className?: string;
}

export function IconEdit({ className }: IconEditProps) {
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
        d="M8.84 2.4L3.37 8.19C3.16 8.41 2.96 8.85 2.92 9.15L2.67 11.31C2.59 12.09 3.15 12.62 3.92 12.49L6.07 12.12C6.37 12.07 6.79 11.85 6.99 11.62L12.47 5.83C13.41 4.83 13.84 3.69 12.37 2.29C10.9 0.91 9.79 1.4 8.84 2.4ZM7.93 3.37C8.07 4.26 8.5 5.08 9.16 5.7C9.81 6.33 10.66 6.71 11.56 6.8M2 14.67H14"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
