import { cn } from '@/utils/cn';

interface IconModuleProps {
  className?: string;
}

export function IconModule({ className }: IconModuleProps) {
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
        d="M5.33 2.33H10.67C13.33 2.33 14.67 3.67 14.67 6.33V9.67C14.67 12.33 13.33 13.67 10.67 13.67H5.33C2.67 13.67 1.33 12.33 1.33 9.67V6.33C1.33 3.67 2.67 2.33 5.33 2.33ZM6.67 6.1V9.9L10 8L6.67 6.1Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
