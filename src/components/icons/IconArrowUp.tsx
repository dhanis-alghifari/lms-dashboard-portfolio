import { cn } from '@/utils/cn';

interface IconArrowUpProps {
  className?: string;
}

export function IconArrowUp({ className }: IconArrowUpProps) {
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
        d="M8 12.67V3.33M3.67 7.67L8 3.33L12.33 7.67"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
