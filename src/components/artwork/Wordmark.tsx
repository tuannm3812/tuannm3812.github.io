// The "Mike." wordmark (Mike, 29 Nov): Figtree Black in brand blue, with one
// underline that lifts into the amber full stop. The tn tile in
// public/favicon.svg is its small partner. Usage rules: docs/15, 29 Nov.

export default function Wordmark({
  height = 40,
  className,
}: {
  height?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="10 20 300 150"
      height={height}
      width={height * 2}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <text
        x="20"
        y="120"
        fontFamily="Figtree, sans-serif"
        fontWeight={900}
        fontSize={120}
        letterSpacing={-5.4}
        className="fill-brand dark:fill-[#5b84ff]"
      >
        Mike
      </text>
      <path
        d="M24 150 H268 Q292 150 292 128"
        fill="none"
        strokeWidth={9}
        strokeLinecap="round"
        className="stroke-brand dark:stroke-[#5b84ff]"
      />
      <circle cx="292" cy="110" r="12" className="fill-amber-500 dark:fill-amber-400" />
    </svg>
  );
}
