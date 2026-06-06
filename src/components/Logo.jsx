// Logo SVG sederhana — coffee cup + saucer.
// Bisa diganti dengan file logo-mu sendiri (PNG/SVG) kalau sudah ada.

export default function Logo({ className = 'w-8 h-8', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Saucer */}
      <ellipse cx="24" cy="40" rx="18" ry="3" fill={color} opacity="0.25" />
      {/* Steam */}
      <path
        d="M18 6c0 3-2 4-2 7"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M24 4c0 3-2 4-2 7"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M30 6c0 3-2 4-2 7"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Cup handle */}
      <path
        d="M34 22h2a4 4 0 0 1 0 8h-2"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Cup body */}
      <path
        d="M10 18h28l-3 18a4 4 0 0 1-4 3.5H17a4 4 0 0 1-4-3.5L10 18z"
        fill={color}
      />
    </svg>
  )
}
