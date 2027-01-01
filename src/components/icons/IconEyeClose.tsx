interface IconEyeCloseProps {
  className?: string;
  color?: string;
}

export function IconEyeClose({ className = '', color = 'currentColor' }: IconEyeCloseProps) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M1.20283 6.79703C1.15421 6.92799 1.15421 7.07206 1.20283 7.20303C1.67632 8.35111 2.48005 9.33275 3.51211 10.0235C4.54418 10.7143 5.7581 11.083 6.99999 11.083C8.24189 11.083 9.45581 10.7143 10.4879 10.0235C11.5199 9.33275 12.3237 8.35111 12.7972 7.20303C12.8458 7.07206 12.8458 6.92799 12.7972 6.79703C12.3237 5.64894 11.5199 4.6673 10.4879 3.97655C9.45581 3.2858 8.24189 2.91705 6.99999 2.91705C5.7581 2.91705 4.54418 3.2858 3.51211 3.97655C2.48005 4.6673 1.67632 5.64894 1.20283 6.79703Z"
        stroke={color}
        strokeWidth="1.16667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 8.75C7.9665 8.75 8.75 7.9665 8.75 7C8.75 6.0335 7.9665 5.25 7 5.25C6.0335 5.25 5.25 6.0335 5.25 7C5.25 7.9665 6.0335 8.75 7 8.75Z"
        stroke={color}
        strokeWidth="1.16667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.5 1.5L12.5 12.5"
        stroke={color}
        strokeWidth="1.16667"
        strokeLinecap="round"
      />
    </svg>
  );
}
