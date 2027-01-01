interface IconSidebarToggleProps {
  className?: string;
  color?: string;
}

export function IconSidebarToggle({
  className = '',
  color = 'currentColor',
}: IconSidebarToggleProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <path
        d="M9.6667 9.5L7.6667 7.5L9.6667 5.5"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M6.3333 5.5V9.5"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
