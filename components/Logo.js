export default function Logo({ size = 28, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="physimul-grad" x1="8" y1="54" x2="56" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B4F54" />
          <stop offset="55%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="physimul-wave" x1="6" y1="32" x2="58" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B4F54" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Tilted tapered orbital ellipse */}
      <g transform="rotate(-28 32 32)">
        <path
          d="M 10 32 A 22 9.5 0 0 1 54 32"
          stroke="url(#physimul-grad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 54 32 A 22 9.5 0 0 1 10 32"
          stroke="url(#physimul-grad)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
      </g>

      {/* Flowing sine wave intersecting the orbit */}
      <path
        d="M 7 35 C 14 14, 24 14, 32 32 C 40 50, 50 50, 57 29"
        stroke="url(#physimul-wave)"
        strokeWidth="3.1"
        strokeLinecap="round"
      />

      {/* Single circular particle dot near the top right */}
      <circle cx="49" cy="19" r="4.6" fill="#10B981" />
    </svg>
  );
}
