export function HeroTopArc() {
  return (
    <svg
      viewBox="0 0 380 200"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute top-0 left-0 z-20 h-32 w-60 sm:h-40 sm:w-80 opacity-90"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="top-arc-gold" x1="0" y1="0" x2="260" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3dfb3" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#d4ae69" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#d4ae69" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M-8 0C16 92 92 142 238 176" stroke="url(#top-arc-gold)" strokeWidth="2.2" />
      <path d="M-8 14C20 100 94 148 214 178" stroke="url(#top-arc-gold)" strokeWidth="0.9" strokeOpacity="0.65" />
    </svg>
  );
}

export function HeroBottomWave() {
  return (
    <svg
      viewBox="0 0 1440 120"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 w-full sm:h-24"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-wave-gold" x1="0" y1="60" x2="1440" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f4e0b2" stopOpacity="0.85" />
          <stop offset="28%" stopColor="#d4ae69" stopOpacity="0.52" />
          <stop offset="56%" stopColor="#8d6a30" stopOpacity="0.16" />
          <stop offset="84%" stopColor="#e5c78a" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#f4e0b2" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="hero-wave-fill" x1="0" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#050403" stopOpacity="0" />
          <stop offset="100%" stopColor="#050403" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path
        d="M0 16C180 68 380 112 690 98C1010 84 1230 34 1440 6V120H0V16Z"
        fill="url(#hero-wave-fill)"
      />
      <path
        d="M0 24C190 78 400 112 700 94C990 76 1210 38 1440 8"
        stroke="url(#hero-wave-gold)"
        strokeWidth="2.1"
      />
      <path
        d="M0 36C210 88 430 116 720 96C1010 77 1230 46 1440 20"
        stroke="url(#hero-wave-gold)"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export function SectionSilkWave({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 160"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none h-24 w-full sm:h-32 ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silk-wave-grad" x1="0" y1="140" x2="1440" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c79e55" stopOpacity="0" />
          <stop offset="35%" stopColor="#d9b46e" stopOpacity="0.18" />
          <stop offset="72%" stopColor="#edd39b" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#c79e55" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path
        d="M0 116C260 156 540 120 820 82C1100 44 1280 18 1440 34"
        stroke="url(#silk-wave-grad)"
        strokeWidth="2"
      />
      <path
        d="M0 128C280 160 560 126 840 88C1120 50 1290 28 1440 48"
        stroke="url(#silk-wave-grad)"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      <path
        d="M0 140C300 162 590 132 870 96C1140 60 1300 38 1440 62"
        stroke="url(#silk-wave-grad)"
        strokeWidth="0.6"
        strokeOpacity="0.4"
      />
    </svg>
  );
}
