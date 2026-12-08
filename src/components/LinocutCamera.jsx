/**
 * Linocut pink & charcoal SLR camera illustration inspired directly by the Kalaarth logo.
 * Used as the hero focal illustration and decorative stamp motifs.
 */
export default function LinocutCamera({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kalaarth linocut camera illustration"
      role="img"
    >
      <defs>
        <pattern id="cam-halftone" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#2A2A2A" fillOpacity="0.28" />
          <circle cx="6" cy="6" r="0.9" fill="#2A2A2A" fillOpacity="0.2" />
        </pattern>
        <filter id="cam-stamp" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" />
        </filter>
      </defs>

      <g filter="url(#cam-stamp)" transform="rotate(-11 210 190)">
        {/* Top Prism / Pentaprism housing */}
        <path
          d="M92 98 L128 42 L218 42 L248 98 Z"
          fill="#F0928F"
          stroke="#2A2A2A"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M128 42 L118 98 L92 98 Z" fill="#2A2A2A" opacity="0.88" />

        {/* Hot shoe / Top dial */}
        <rect
          x="248"
          y="64"
          width="44"
          height="28"
          rx="3"
          fill="#F0928F"
          stroke="#2A2A2A"
          strokeWidth="5"
        />
        <rect x="256" y="70" width="14" height="14" fill="#2A2A2A" />

        {/* Shutter dial left */}
        <rect
          x="44"
          y="80"
          width="40"
          height="20"
          rx="3"
          fill="#2A2A2A"
          stroke="#2A2A2A"
          strokeWidth="4"
        />

        {/* Main SLR Body */}
        <rect
          x="24"
          y="96"
          width="334"
          height="196"
          rx="14"
          fill="#F0928F"
          stroke="#2A2A2A"
          strokeWidth="7"
        />

        {/* Linocut halftone shading across body */}
        <rect x="24" y="96" width="334" height="196" rx="14" fill="url(#cam-halftone)" />

        {/* Left dark grip strip */}
        <rect x="28" y="102" width="52" height="184" rx="8" fill="#2A2A2A" />
        <circle cx="54" cy="222" r="13" fill="#F0928F" />
        <circle cx="54" cy="222" r="6" fill="#2A2A2A" />

        {/* Film advance lever / details */}
        <rect x="304" y="114" width="36" height="16" rx="3" fill="#2A2A2A" />
        <circle cx="322" cy="156" r="10" fill="#2A2A2A" />

        {/* Lens Barrel Outer */}
        <circle cx="212" cy="206" r="108" fill="#2A2A2A" />
        <circle
          cx="212"
          cy="206"
          r="98"
          fill="#F0928F"
          stroke="#2A2A2A"
          strokeWidth="6"
          strokeDasharray="10 6"
        />
        <circle cx="212" cy="206" r="82" fill="#2A2A2A" />

        {/* Focus grip ticks */}
        <circle
          cx="212"
          cy="206"
          r="70"
          fill="none"
          stroke="#F0928F"
          strokeWidth="8"
          strokeDasharray="4 7"
        />

        {/* Inner Pink & Charcoal Lens Rings */}
        <circle cx="212" cy="206" r="56" fill="#F0928F" stroke="#2A2A2A" strokeWidth="5" />
        <circle cx="212" cy="206" r="40" fill="#2A2A2A" />

        {/* Glass reflection highlight */}
        <path
          d="M190 184 Q208 172 228 182"
          stroke="#F4EDE0"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle cx="228" cy="220" r="6" fill="#F0928F" opacity="0.7" />
      </g>
    </svg>
  );
}
