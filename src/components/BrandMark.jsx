export function BrandMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#064E3B" />
      <rect
        x="11"
        y="6.5"
        width="14"
        height="23"
        rx="3.2"
        stroke="#D4A017"
        strokeWidth="1.9"
      />
      <line
        x1="15.5"
        y1="25.5"
        x2="20.5"
        y2="25.5"
        stroke="#FFF8EE"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.4 16.5L17.3 18.4L21.1 14.3"
        stroke="#FFF8EE"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
