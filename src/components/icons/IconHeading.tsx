import { cn } from '@/utils/cn';

interface IconHeadingProps {
  className?: string;
}

export function IconHeading({ className }: IconHeadingProps) {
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
        d="M4 2.5V13.5M12 2.5V13.5M4 8H12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
