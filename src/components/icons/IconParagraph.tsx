import { cn } from '@/utils/cn';

interface IconParagraphProps {
  className?: string;
}

export function IconParagraph({ className }: IconParagraphProps) {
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
        d="M9 2.5V13.5M12 2.5V13.5M13.5 2.5H6.25A3 3 0 0 0 6.25 8.5H9"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
