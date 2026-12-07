/** Inline SVG art. Decorative only (aria-hidden). Palette colours only. */

export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 400"
      className={className}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      <rect x="0" y="0" width="480" height="400" rx="28" fill="#2B3A67" />
      <circle cx="350" cy="110" r="150" fill="#7F9D8A" opacity="0.28" />
      <circle cx="350" cy="110" r="100" fill="#7F9D8A" opacity="0.4" />
      <circle cx="350" cy="110" r="52" fill="#FBF7F0" />
      {/* two arcs: care handed from one to the next */}
      <path d="M40 330 C 110 190, 230 190, 300 270" fill="none" stroke="#FBF7F0" strokeWidth="6" strokeLinecap="round" />
      <path d="M180 360 C 250 250, 360 250, 440 330" fill="none" stroke="#7A3B5E" strokeWidth="10" strokeLinecap="round" />
      <circle cx="300" cy="270" r="16" fill="#FBF7F0" />
      <circle cx="440" cy="330" r="12" fill="#7A3B5E" />
      <circle cx="40" cy="330" r="12" fill="#7F9D8A" />
      <circle cx="90" cy="70" r="6" fill="#FBF7F0" opacity="0.7" />
      <circle cx="140" cy="110" r="4" fill="#7F9D8A" />
      <circle cx="60" cy="150" r="4" fill="#FBF7F0" opacity="0.5" />
    </svg>
  );
}

export function ProgramIcon({ id }: { id: string }) {
  const common = {
    viewBox: "0 0 48 48",
    width: 48,
    height: 48,
    "aria-hidden": true as const,
    focusable: "false" as const,
    role: "presentation" as const,
  };
  switch (id) {
    case "education":
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#2B3A67" />
          <path d="M10 15 L24 11 L38 15 V35 L24 31 L10 35 Z" fill="none" stroke="#FBF7F0" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M24 11 V31" stroke="#7F9D8A" strokeWidth="2.4" />
        </svg>
      );
    case "nutrition":
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#7F9D8A" />
          <path d="M12 22 H36 C36 31 31 36 24 36 C17 36 12 31 12 22 Z" fill="#1D2233" />
          <path d="M18 18 C18 14 22 14 22 10 M26 18 C26 14 30 14 30 10" stroke="#1D2233" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "health":
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#7A3B5E" />
          <path d="M20 11 H28 V20 H37 V28 H28 V37 H20 V28 H11 V20 H20 Z" fill="#FBF7F0" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#2B3A67" />
          <path d="M9 24 L24 11 L39 24 V37 H9 Z" fill="none" stroke="#FBF7F0" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="24" cy="27" r="4" fill="#7F9D8A" />
        </svg>
      );
  }
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" className={className} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="20" fill="#2B3A67" />
      <circle cx="26" cy="14" r="6" fill="#FBF7F0" />
      <path d="M7 28 C 12 18, 20 18, 25 24" fill="none" stroke="#7F9D8A" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 33 C 20 25, 28 25, 34 31" fill="none" stroke="#FBF7F0" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
