export function HeroIllustration() {
  return (
    <svg
      className="hero-illustration"
      viewBox="0 0 1400 600"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="hero-ring-color"
          x1="155"
          y1="170"
          x2="495"
          y2="480"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#d7c4ff" />
          <stop offset="0.35" stopColor="#b49aff" />
          <stop offset="0.7" stopColor="#8061a6" />
          <stop offset="1" stopColor="#3d2d4d" />
        </linearGradient>
        <linearGradient
          id="hero-ring-distant"
          x1="390"
          y1="450"
          x2="1180"
          y2="150"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#a581d6" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#9270b9" stopOpacity="0.17" />
          <stop offset="1" stopColor="#b49aff" stopOpacity="0.09" />
        </linearGradient>
        <linearGradient
          id="hero-ring-focus"
          x1="160"
          y1="140"
          x2="490"
          y2="440"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.2" stopColor="white" />
          <stop offset="0.55" stopColor="white" stopOpacity="0.9" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="hero-ring-defocus"
          x1="160"
          y1="140"
          x2="490"
          y2="440"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.2" stopColor="white" stopOpacity="0" />
          <stop offset="0.55" stopColor="white" stopOpacity="0.1" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask
          id="hero-ring-sharp"
          maskUnits="userSpaceOnUse"
          x="-100"
          y="-100"
          width="1600"
          height="800"
        >
          <rect
            x="-100"
            y="-100"
            width="1600"
            height="800"
            fill="url(#hero-ring-focus)"
          />
        </mask>
        <mask
          id="hero-ring-soft"
          maskUnits="userSpaceOnUse"
          x="-100"
          y="-100"
          width="1600"
          height="800"
        >
          <rect
            x="-100"
            y="-100"
            width="1600"
            height="800"
            fill="url(#hero-ring-defocus)"
          />
        </mask>
        <filter
          id="hero-ring-blur"
          x="-30%"
          y="-40%"
          width="160%"
          height="180%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <filter
          id="hero-ring-depth"
          x="-20%"
          y="-40%"
          width="140%"
          height="180%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <ellipse
          id="hero-ring-foreground"
          cx="315"
          cy="285"
          rx="207"
          ry="167"
          stroke="url(#hero-ring-color)"
          strokeWidth="78"
          transform="rotate(-32 315 285)"
        />
      </defs>
      <g className="hero-background-ring" transform="rotate(-13 840 310)">
        <ellipse
          cx="840"
          cy="310"
          rx="470"
          ry="195"
          stroke="url(#hero-ring-distant)"
          strokeWidth="58"
          filter="url(#hero-ring-depth)"
        />
      </g>
      <g className="hero-foreground-ring">
        <use href="#hero-ring-foreground" mask="url(#hero-ring-sharp)" />
        <g mask="url(#hero-ring-soft)">
          <use href="#hero-ring-foreground" filter="url(#hero-ring-blur)" />
        </g>
      </g>
    </svg>
  );
}

export function MobileHeroIllustration() {
  return (
    <svg
      className="hero-mobile-illustration"
      viewBox="0 0 400 230"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-mobile-ring" x1="108" y1="47" x2="285" y2="180" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e3d5ff" />
          <stop offset="0.35" stopColor="#b49aff" />
          <stop offset="0.7" stopColor="#8061a6" />
          <stop offset="1" stopColor="#372a45" />
        </linearGradient>
        <linearGradient id="hero-mobile-orbit" x1="35" y1="80" x2="365" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#b49aff" stopOpacity="0" />
          <stop offset="0.4" stopColor="#c9b5f2" stopOpacity="0.3" />
          <stop offset="1" stopColor="#b49aff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse
        cx="200" cy="119" rx="174" ry="47"
        transform="rotate(12 200 119)"
        stroke="url(#hero-mobile-orbit)"
      />
      <g transform="rotate(-24 200 112)">
        <ellipse cx="200" cy="118" rx="113" ry="65" stroke="#2d233b" strokeWidth="34" />
        <ellipse cx="200" cy="112" rx="113" ry="65" stroke="url(#hero-mobile-ring)" strokeWidth="34" />
        <path d="M 74 100 A 130 82 0 0 1 250 37" stroke="#eee5ff" strokeOpacity="0.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
