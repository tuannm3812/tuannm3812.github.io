// Small drawings that explain a step. They carry no data.

export function DataDrawing() {
  return (
    <svg
      viewBox="0 0 330 150"
      role="img"
      aria-label="Drawing: a table with one amber cell set aside"
    >
      <g fill="var(--color-sky-light)">
        <path d="M40 28h150v18H40z" fill="var(--color-brand)" />
        <path d="M40 52h46v18H40zM92 52h46v18H92zM144 52h46v18h-46zM40 76h46v18H40zM144 76h46v18h-46zM40 100h46v18H40zM92 100h46v18H92zM144 100h46v18h-46z" />
      </g>
      <path
        d="M92 76h46v18H92z"
        fill="none"
        stroke="var(--color-grey)"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <path d="M200 85h36m-9-8 9 8-9 8" fill="none" stroke="var(--color-deep)" strokeWidth="3" />
      <rect x="246" y="76" width="46" height="18" fill="var(--color-alert)" />
    </svg>
  );
}

export function WorkflowDrawing() {
  return (
    <svg
      viewBox="0 0 330 150"
      role="img"
      aria-label="Drawing: an app window with a question and a chart as its answer"
    >
      <rect
        x="50"
        y="20"
        width="230"
        height="112"
        rx="10"
        fill="var(--color-pale)"
        stroke="var(--color-deep)"
        strokeWidth="3"
      />
      <path d="M50 42h230" stroke="var(--color-deep)" strokeWidth="3" />
      <rect x="150" y="52" width="116" height="18" rx="9" fill="var(--color-brand)" />
      <path
        d="M70 118V98M94 118V84M118 118V92M142 118V76"
        stroke="var(--color-sky)"
        strokeWidth="16"
      />
      <path
        d="M178 88h86M178 102h86M178 116h56"
        stroke="var(--color-grey)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TraceDrawing() {
  return (
    <svg
      viewBox="0 0 330 150"
      role="img"
      aria-label="Drawing: an answer linked back to the two records it came from"
    >
      <g fill="var(--color-sky-light)">
        <rect x="34" y="22" width="70" height="22" rx="5" />
        <rect x="34" y="52" width="70" height="22" rx="5" fill="var(--color-brand)" />
        <rect x="34" y="82" width="70" height="22" rx="5" />
        <rect x="34" y="112" width="70" height="22" rx="5" fill="var(--color-brand)" />
      </g>
      <path
        d="M204 77h-30q-20 0-30-7t-36-7M204 77h-30q-20 0-30 23t-36 23"
        fill="none"
        stroke="var(--color-deep)"
        strokeWidth="3"
      />
      <rect x="204" y="48" width="96" height="58" rx="10" fill="var(--color-deep)" />
      <path
        d="m234 77 12 12 24-24"
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RetryLoopDrawing() {
  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label="Drawing: try a fix, see what happens, and revise it"
      className="card-media bg-pale"
    >
      <rect x="40" y="82" width="62" height="56" rx="12" fill="var(--color-brand)" />
      <rect x="129" y="82" width="62" height="56" rx="12" fill="var(--color-sky)" />
      <rect x="218" y="82" width="62" height="56" rx="12" fill="var(--color-deep)" />
      <path d="M106 110h16M195 110h16" stroke="var(--color-deep)" strokeWidth="4" />
      <path
        d="M249 148v28H71v-26m-10 11 10-11 10 11"
        fill="none"
        stroke="var(--color-deep)"
        strokeWidth="4"
      />
      <path
        d="m236 110 9 9 18-18"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Contact: scattered squares on the left become a question, then an orderly reply. */
export function ReplyDrawing() {
  const scattered = Array.from({ length: 34 }, (_, i) => {
    const r = (n: number) => Math.abs(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;
    return { x: r(1) * 400, y: 12 + r(2) * 200, size: 9 + r(3) * 15, turn: r(4) * 90, tone: i % 4 };
  });
  const tones = ['#6d93ff', '#3f5fc9', '#bccfff', '#3f5fc9'];
  return (
    <svg
      viewBox="0 0 1240 240"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Drawing: scattered squares become a question, and a reply puts them in order"
      className="block h-[220px] w-full bg-field"
    >
      {scattered.map((s, i) => (
        <rect
          key={i}
          x={s.x}
          y={s.y}
          width={s.size}
          height={s.size}
          rx={s.size * 0.24}
          transform={`rotate(${s.turn} ${s.x + s.size / 2} ${s.y + s.size / 2})`}
          fill={tones[s.tone]}
        />
      ))}
      <path
        d="M460 52h130a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16h-84l-26 26v-26h-20a16 16 0 0 1-16-16V68a16 16 0 0 1 16-16z"
        fill="#fff"
      />
      <g fill="#0540f2">
        <rect x="470" y="80" width="18" height="18" rx="4" transform="rotate(14 479 89)" />
        <rect x="506" y="98" width="18" height="18" rx="4" transform="rotate(-22 515 107)" />
        <rect x="536" y="76" width="18" height="18" rx="4" transform="rotate(32 545 85)" />
        <rect x="566" y="102" width="18" height="18" rx="4" transform="rotate(-9 575 111)" />
      </g>
      <path
        d="M650 92h130a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16h-20v26l-26-26h-84a16 16 0 0 1-16-16v-64a16 16 0 0 1 16-16z"
        fill="#6d93ff"
      />
      <g fill="#fff">
        {[660, 692, 724, 756].map((x) => (
          <rect key={x} x={x} y="131" width="18" height="18" rx="4" />
        ))}
      </g>
      {Array.from({ length: 60 }, (_, i) => (
        <rect
          key={i}
          x={852 + (i % 12) * 32}
          y={30 + Math.floor(i / 12) * 38}
          width="20"
          height="20"
          rx="5"
          fill={i % 12 === 0 ? '#bccfff' : '#3f5fc9'}
        />
      ))}
    </svg>
  );
}
