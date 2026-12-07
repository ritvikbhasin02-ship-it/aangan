/** Inline SVG art. Decorative only (aria-hidden). Palette colours only. */

export function Logo({ className = "", size = 36 }: { className?: string; size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="20" fill="#273469" />
      <circle cx="26" cy="14" r="6" fill="#F6F7F6" />
      <path d="M7 28 C 12 18, 20 18, 25 24" fill="none" stroke="#7F9D8A" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 33 C 20 25, 28 25, 34 31" fill="none" stroke="#F6F7F6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** A short rule used under page titles. */
export function Rule({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block h-[3px] w-14 rounded bg-plum ${className}`} />;
}

export function ProgramIcon({ id, size = 48 }: { id: string; size?: number }) {
  const common = {
    viewBox: "0 0 48 48",
    width: size,
    height: size,
    "aria-hidden": true as const,
    focusable: "false" as const,
    role: "presentation" as const,
  };
  switch (id) {
    case "education":
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#273469" />
          <path d="M10 15 L24 11 L38 15 V35 L24 31 L10 35 Z" fill="none" stroke="#F6F7F6" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M24 11 V31" stroke="#7F9D8A" strokeWidth="2.4" />
        </svg>
      );
    case "nutrition":
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#7F9D8A" />
          <path d="M12 22 H36 C36 31 31 36 24 36 C17 36 12 31 12 22 Z" fill="#1B1E27" />
          <path d="M18 18 C18 14 22 14 22 10 M26 18 C26 14 30 14 30 10" stroke="#1B1E27" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "health":
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#7A3B5E" />
          <path d="M20 11 H28 V20 H37 V28 H28 V37 H20 V28 H11 V20 H20 Z" fill="#F6F7F6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect width="48" height="48" rx="12" fill="#273469" />
          <path d="M9 24 L24 11 L39 24 V37 H9 Z" fill="none" stroke="#F6F7F6" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="24" cy="27" r="4" fill="#7F9D8A" />
        </svg>
      );
  }
}

/** Abstract panel used on funder cards: two arcs and a sun, palette colours. */
export function ArcPanel({ tone = "indigo", className = "" }: { tone?: "indigo" | "sage"; className?: string }) {
  const bg = tone === "indigo" ? "#273469" : "#3F6150";
  return (
    <svg
      viewBox="0 0 400 200"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
    >
      <rect width="400" height="200" fill={bg} />
      <circle cx="310" cy="60" r="90" fill="#C6D6CC" opacity="0.14" />
      <circle cx="310" cy="60" r="44" fill="#C6D6CC" opacity="0.22" />
      <circle cx="310" cy="60" r="18" fill="#F6F7F6" />
      <path d="M-10 190 C 70 90, 170 90, 240 160" fill="none" stroke="#F6F7F6" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 215 C 190 120, 300 120, 410 200" fill="none" stroke="#C6D6CC" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
