import { cn } from '@/utils/cn';

interface IconBoldProps {
  className?: string;
}

export function IconBold({ className }: IconBoldProps) {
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
        d="M4.5 8H9.5A2.75 2.75 0 0 1 9.5 13.5H4.5V2.5H8.75A2.75 2.75 0 0 1 8.75 8"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
