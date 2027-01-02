import { cn } from '@/utils/cn';

interface IconItalicProps {
  className?: string;
}

export function IconItalic({ className }: IconItalicProps) {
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
        d="M12.5 2.5H6.5M9.5 13.5H3.5M10 2.5L6 13.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
