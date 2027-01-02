import { cn } from '@/utils/cn';

interface IconBulletListProps {
  className?: string;
}

export function IconBulletList({ className }: IconBulletListProps) {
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
        d="M2.5 4H2.51M2.5 8H2.51M2.5 12H2.51M5.5 4H13.5M5.5 8H13.5M5.5 12H13.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
