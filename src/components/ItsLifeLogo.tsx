export function ItsLifeLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="18" fill="#FFFFFF" />
      <rect
        x="1.75"
        y="1.75"
        width="60.5"
        height="60.5"
        rx="16.25"
        stroke="#E8E4DC"
        strokeWidth="2.5"
      />
      <circle cx="32" cy="34" r="19" fill="#FEF3C7" fillOpacity="0.72" />
      <path
        d="M32 49V33"
        stroke="#18181B"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34C32 25 22 25 19 18"
        stroke="#FF6B6B"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34C32 25 42 25 45 18"
        stroke="#10B981"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34V16"
        stroke="#3B82F6"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="19" cy="17" r="4.5" fill="#FF6B6B" />
      <circle cx="32" cy="14" r="4.5" fill="#3B82F6" />
      <circle cx="45" cy="17" r="4.5" fill="#10B981" />
      <circle cx="32" cy="49" r="4" fill="#F59E0B" />
    </svg>
  );
}
