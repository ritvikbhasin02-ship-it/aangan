import Image from "next/image";

/** On-brand gradient fallbacks: indigo to sage. */
const tones = [
  "linear-gradient(160deg, #1b2550 0%, #273469 52%, #5f8270 100%)",
  "linear-gradient(200deg, #1b2550 0%, #273469 42%, #7f9d8a 100%)",
  "linear-gradient(135deg, #273469 0%, #46695a 58%, #7f9d8a 100%)",
  "linear-gradient(180deg, #273469 0%, #34507a 40%, #6f917c 100%)",
  "linear-gradient(145deg, #1b2550 0%, #2f4a6d 50%, #7f9d8a 100%)",
];

function toneFor(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % tones.length;
}

/**
 * Fills its (relatively positioned) parent. Shows the real image when
 * `exists`, otherwise a gradient placeholder carrying the alt label.
 * Safe to use from server and client components (no fs access here).
 */
export function ImageFill({
  src,
  alt,
  exists,
  sizes = "100vw",
  priority = false,
  showLabel = true,
  imgClassName = "",
}: {
  src: string;
  alt: string;
  exists: boolean;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
  imgClassName?: string;
}) {
  if (exists) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 overflow-hidden ${imgClassName}`}
      style={{ backgroundImage: tones[toneFor(src)] }}
    >
      {/* soft courtyard motif: a low sun and two arcs */}
      <svg
        aria-hidden="true"
        focusable="false"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="300" cy="90" r="120" fill="#c6d6cc" opacity="0.12" />
        <circle cx="300" cy="90" r="70" fill="#c6d6cc" opacity="0.16" />
        <circle cx="300" cy="90" r="30" fill="#f6f7f6" opacity="0.5" />
        <path d="M-20 270 C 70 150, 190 150, 260 230" fill="none" stroke="#f6f7f6" strokeOpacity="0.28" strokeWidth="3" strokeLinecap="round" />
        <path d="M120 310 C 200 200, 310 200, 420 290" fill="none" stroke="#c6d6cc" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      </svg>
      {showLabel && (
        <span className="absolute bottom-3 left-3 max-w-[85%] rounded bg-white/92 px-2.5 py-1 text-[11px] font-semibold leading-snug text-ink">
          {alt}
        </span>
      )}
    </div>
  );
}
