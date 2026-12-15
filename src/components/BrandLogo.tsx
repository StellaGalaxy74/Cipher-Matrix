export function BrandLogo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cipherShieldGrad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="55%" stopColor="#00BFFF" />
          <stop offset="100%" stopColor="#1677FF" />
        </linearGradient>
      </defs>
      {/* Outer Cybersecurity Shield */}
      <path
        d="M24 3.5L7.5 10.2V22.5C7.5 33.4 14.5 42.3 24 45C33.5 42.3 40.5 33.4 40.5 22.5V10.2L24 3.5Z"
        className="fill-[#00BFFF]/15 dark:fill-[#071B35]/90"
        stroke="url(#cipherShieldGrad)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Digital Matrix Grid */}
      <path
        d="M15 15H33M15 23H33M19 11V34M29 11V34"
        stroke="#00BFFF"
        strokeOpacity="0.42"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Matrix Nodes */}
      <circle cx="19" cy="15" r="1.4" fill="#00E5FF" />
      <circle cx="29" cy="15" r="1.4" fill="#8BE8FF" />
      <circle cx="19" cy="30" r="1.4" fill="#1677FF" />
      {/* Investigation Magnifying Glass integrated with Shield */}
      <circle
        cx="23"
        cy="22"
        r="6.8"
        className="fill-[#030914]/90"
        stroke="url(#cipherShieldGrad)"
        strokeWidth="2.3"
      />
      <path
        d="M28 27L33.5 32.5"
        stroke="#00E5FF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M20.5 22L22.2 23.7L25.6 20.3"
        stroke="#00E5FF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
