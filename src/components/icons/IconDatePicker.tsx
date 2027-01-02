import { cn } from '@/utils/cn';

interface IconDatePickerProps {
  className?: string;
}

export function IconDatePicker({ className }: IconDatePickerProps) {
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
        d="M5.33 1.33V4M10.67 1.33V4M2 6.67H14M3.33 2.67H12.67A1.33 1.33 0 0 1 14 4V13.33A1.33 1.33 0 0 1 12.67 14.67H3.33A1.33 1.33 0 0 1 2 13.33V4A1.33 1.33 0 0 1 3.33 2.67Z"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
