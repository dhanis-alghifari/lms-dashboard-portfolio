import { cn } from '@/utils/cn';

interface IconSearchProps {
  className?: string;
}

export function IconSearch({ className }: IconSearchProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('size-4 shrink-0', className)}
    >
      <path
        d="M11.5 21A9.5 9.5 0 1 0 11.5 2A9.5 9.5 0 0 0 11.5 21ZM22 22L20 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
