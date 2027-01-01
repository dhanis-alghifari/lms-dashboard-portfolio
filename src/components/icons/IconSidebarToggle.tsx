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
        d="M11.3333 12L7.3333 8L11.3333 4"
        stroke={color}
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M4.6667 4V12"
        stroke={color}
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
