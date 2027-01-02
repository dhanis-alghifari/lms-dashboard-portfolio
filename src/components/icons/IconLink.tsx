import { cn } from '@/utils/cn';

interface IconLinkProps {
  className?: string;
}

export function IconLink({ className }: IconLinkProps) {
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
        d="M6.5 8.5A3.25 3.25 0 0 0 11.4 8.9L13.4 6.9A3.25 3.25 0 0 0 8.8 2.3L7.7 3.4M9.5 7.5A3.25 3.25 0 0 0 4.6 7.1L2.6 9.1A3.25 3.25 0 0 0 7.2 13.7L8.3 12.6"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
