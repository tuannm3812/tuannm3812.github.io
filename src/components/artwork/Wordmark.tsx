// The logo (Mike, 1 Jan 2027): messy records as small turned squares, one line
// fitted through them, ending in the amber dot, then "Mike Nguyen". The mark
// alone is the favicon (public/favicon.svg). Decision record: docs/15.

export function LogoMark({ size = 30, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <g fill={onDark ? '#5f7fe0' : '#9db4f5'}>
        <rect x="5" y="33" width="8" height="8" rx="2" transform="rotate(14 9 37)" />
        <rect x="20" y="50" width="8" height="8" rx="2" transform="rotate(-20 24 54)" />
        <rect x="22" y="26" width="7" height="7" rx="2" transform="rotate(30 26 30)" />
        <rect x="37" y="41" width="7" height="7" rx="2" transform="rotate(-12 40 44)" />
      </g>
      <path
        d="M8 54C22 46 32 38 44 22"
        fill="none"
        stroke={onDark ? '#bccfff' : '#0540f2'}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <circle cx="53" cy="11" r="7" fill={onDark ? '#ffb938' : '#f59e0b'} />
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
