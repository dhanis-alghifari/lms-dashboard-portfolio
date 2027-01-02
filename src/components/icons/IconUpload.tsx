import { cn } from '@/utils/cn';

interface IconUploadProps {
  className?: string;
}

export function IconUpload({ className }: IconUploadProps) {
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
        d="M8 10V2M4.5 5.5L8 2L11.5 5.5M2 10V12.5A1.5 1.5 0 0 0 3.5 14H12.5A1.5 1.5 0 0 0 14 12.5V10"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
