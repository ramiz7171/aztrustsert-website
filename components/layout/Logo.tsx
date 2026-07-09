type LogoProps = {
  /** Tagline shown under the wordmark. */
  tagline?: string;
};

/** Typographic logo for AZ TRUST SERT. */
export function Logo({ tagline }: LogoProps) {
  return (
    <span className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="7"
          stroke="url(#logo-g)"
          strokeWidth="1.5"
        />
        {/* Waveform: the measurement motif */}
        <path
          d="M6 16h4l2.5-6 3 12 2.5-6h6"
          stroke="url(#logo-g)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="logo-g" x1="2" y1="2" x2="30" y2="30">
            <stop stopColor="#2E6FED" />
            <stop offset="1" stopColor="#19C6B6" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[15px] font-bold tracking-[0.08em] text-white">
          AZ TRUST <span className="text-teal">SERT</span>
        </span>
        {tagline && (
          <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-body-dark">
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
