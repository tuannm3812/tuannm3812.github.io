// The logo (Mike, 1 Jan 2027): a line chart that rises, reads as the N of
// Nguyen and ends at the amber answer, then "Mike Nguyen". The mark alone is the
// favicon (public/favicon.svg). Decision record: docs/15.

export function LogoMark({ size = 30, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <path
        d="M7 55L19 17L32 43L44 22"
        fill="none"
        stroke={onDark ? '#8aa8ff' : '#0540f2'}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="54" cy="10" r="7" fill={onDark ? '#ffb938' : '#f59e0b'} />
    </svg>
  );
}

export default function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-[20px] font-bold">
      <LogoMark onDark={onDark} />
      Mike Nguyen
    </span>
  );
}
