interface IconChevronRightProps {
  className?: string;
  color?: string;
}

export function IconChevronRight({
  className = '',
  color = 'currentColor',
}: IconChevronRightProps) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.25 10.5L8.75 7L5.25 3.5"
        stroke={color}
        strokeWidth="1.16667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
