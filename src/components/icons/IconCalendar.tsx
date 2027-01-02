import { cn } from '@/utils/cn';

interface IconCalendarProps {
  className?: string;
}

export function IconCalendar({ className }: IconCalendarProps) {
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
        d="M5.33 1.33V3.33M10.67 1.33V3.33M2.33 6.06H13.67M5.33 2.33H10.67C13 2.33 14 3.67 14 5.67V11.33C14 13.33 13 14.67 10.67 14.67H5.33C3 14.67 2 13.33 2 11.33V5.67C2 3.67 3 2.33 5.33 2.33Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 9.13H8.01M5.53 9.13H5.54M5.53 11.13H5.54"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
