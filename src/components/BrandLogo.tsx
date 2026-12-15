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
        className="fill-[#00BFFF]/12 dark:fill-[#071B35]/85"
        stroke="url(#cipherShieldGrad)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Digital Matrix Grid / Circuit Nodes */}
      <path
        d="M15 16H33M15 24H33M19 12V34M29 12V34"
        stroke="#00BFFF"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Central Cipher Lens */}
      <circle
        cx="24"
        cy="23"
        r="7"
        className="fill-[#030914]/85"
        stroke="url(#cipherShieldGrad)"
        strokeWidth="2.2"
      />
      {/* Matrix Binary Core Check */}
      <circle cx="19" cy="16" r="1.4" fill="#00E5FF" />
      <circle cx="29" cy="16" r="1.4" fill="#8BE8FF" />
      <circle cx="19" cy="30" r="1.4" fill="#1677FF" />
      <circle cx="29" cy="30" r="1.4" fill="#00E5FF" />
      <path
        d="M21.5 23L23.2 24.7L26.8 21.1"
        stroke="#00E5FF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
