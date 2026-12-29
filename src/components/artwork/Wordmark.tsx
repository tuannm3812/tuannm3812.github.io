// The logo (Mike, 13 Dec 2026, option L3 / R2): grey scattered points, one
// blue line fitted through them, ending in the amber full stop, then "Mike"
// in Figtree Medium. Messy data in, one clear answer out. The mark alone is
// the favicon (public/favicon.svg). Decision record: docs/15, 13 Dec 2026.

export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g className="fill-slate-400/70 dark:fill-slate-600">
        <circle cx="10" cy="38" r="3.5" />
        <circle cx="24" cy="54" r="3.5" />
        <circle cx="26" cy="31" r="3" />
        <circle cx="40" cy="44" r="3" />
      </g>
      <path
        d="M8 54 C 22 46 32 38 44 22"
        fill="none"
        strokeWidth={7}
        strokeLinecap="round"
        className="stroke-brand dark:stroke-[#5b84ff]"
      />
      <circle cx="53" cy="11" r="6" className="fill-amber-500 dark:fill-amber-400" />
    </svg>
  );
}

export default function Wordmark({
  height = 32,
  className,
}: {
  height?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      <LogoMark size={height} />
      <span
        className="font-medium tracking-[-0.04em] text-[#1f1f1f] dark:text-white"
        style={{ fontSize: height * 0.72, lineHeight: 1 }}
      >
        Mike
      </span>
    </span>
  );
}
