import { cn } from '@/utils/cn';

interface IconTrashProps {
  className?: string;
}

export function IconTrash({ className }: IconTrashProps) {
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
        d="M2 4H14M5.67 4V2.67C5.67 2 6.13 1.33 6.93 1.33H9.07C9.87 1.33 10.33 2 10.33 2.67V4M12.67 4L12.1 12.8C12 14 11.4 14.67 10.13 14.67H5.87C4.6 14.67 4 14 3.9 12.8L3.33 4M6.67 7.33V11M9.33 7.33V11"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
