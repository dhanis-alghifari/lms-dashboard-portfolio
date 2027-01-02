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
        d="M8 12.67V3.33M3.33 8L8 3.33L12.67 8"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
