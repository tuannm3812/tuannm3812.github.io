// One chart per selected project, each showing that project's main result. All
// numbers come from the project's own poster (public/assets/posters). Built in
// HTML so the labels keep their size on a phone and in a narrow card.
import type { CSSProperties, ReactNode } from 'react';

const BRAND = 'var(--color-brand)';
const QUIET = '#8fa9f5';
const EMPTY = 'var(--color-line)';
const AMBER = 'var(--color-alert)';

function Chart({
  label,
  note,
  children,
}: {
  /** What a screen reader hears: the chart's numbers in words. */
  label: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <figure className="chart">
      <div role="img" aria-label={label}>
        <div aria-hidden="true">{children}</div>
      </div>
      <figcaption>{note}</figcaption>
    </figure>
  );
}

function Key({ items }: { items: [colour: string, text: string][] }) {
  return (
    <p className="chart-key">
      {items.map(([colour, text]) => (
        <span key={text}>
          <i style={{ background: colour }} />
          {text}
        </span>
      ))}
    </p>
  );
}

/** A labelled bar: the label above, the value inside or after the end. */
function Bar({
  label,
  value,
  share,
  colour = BRAND,
}: {
  label: ReactNode;
  value: string;
  share: number;
  colour?: string;
}) {
  return (
    <div className="chart-bar">
      <span>{label}</span>
      <div>
        <i style={{ width: `calc((100% - 5.5em) * ${share})`, background: colour }} />
        <b>{value}</b>
      </div>
    </div>
  );
}

function Waffle({ cells, columns }: { cells: string[]; columns: number }) {
  return (
    <div className="chart-waffle" style={{ '--n': columns } as CSSProperties}>
      {cells.map((colour, i) => (
        <i key={i} style={{ background: colour }} />
      ))}
    </div>
  );
}

const repeat = (n: number, colour: string) => Array.from({ length: n }, () => colour);

function TextToSql() {
  return (
    <Chart
      label="One question, two fair answers. Electronics revenue is 173,366 for all orders at list price, and 136,984 for completed orders after discounts, which is 21% lower."
      note="Electronics revenue in a demo shop. Both readings are fair, and the SQL shows which one you got."
    >
      <p className="chart-bubble">Which product categories generate the most revenue?</p>
      <Bar label="All orders, list price" value="173,366" share={1} colour={QUIET} />
      <Bar
        label="Completed orders, after discounts"
        value="136,984"
        share={136984 / 173366}
        colour={BRAND}
      />
      <p className="chart-sql">
        <span>SELECT category, SUM(unit_price * quantity</span>
        <b>+ * (1 - discount_pct)</b>
        <b>+ WHERE order_status = 'Completed'</b>
      </p>
    </Chart>
  );
}

// 10,000 trips as dots, 125 across. The cancelled and ghost trips are spread by
// a fixed "random" order, because the poster gives counts and not positions.
const ACROSS = 125;
const TRIPS = 10000;
const marked = (() => {
  const spots = new Set<number>();
  for (let i = 1; spots.size < 106; i++) {
    const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
    spots.add(Math.floor((x - Math.floor(x)) * TRIPS));
  }
  return [...spots];
})();
const dotPath = (spots: number[], size: number) =>
  spots
    .map((n) => {
      const inset = (1 - size) / 2;
      return `M${(n % ACROSS) + inset} ${Math.floor(n / ACROSS) + inset}h${size}v${size}h-${size}z`;
    })
    .join('');
// Ghost dots are drawn larger, so they keep clear of the edge and each other.
const ghosts: number[] = [];
for (const n of marked) {
  const [x, y] = [n % ACROSS, Math.floor(n / ACROSS)];
  const clear = ghosts.every((g) => Math.hypot((g % ACROSS) - x, Math.floor(g / ACROSS) - y) > 12);
  if (ghosts.length < 8 && clear && x > 3 && x < ACROSS - 4 && y > 3 && y < 76) ghosts.push(n);
}
const CANCELLED_PATH = dotPath(
  marked.filter((n) => !ghosts.includes(n)),
  1.1,
);
const GHOST_PATH = dotPath(ghosts, 2.4);

function Transit() {
  return (
    <Chart
      label="Of every 10,000 trips checked, 9,894 ran, 98 were cancelled and 8 were ghosts that went missing from the live feed."
      note="Of every 10,000 trips checked, one dot each. Ghosts went missing from the live feed. Positions are random."
    >
      <svg viewBox={`0 0 ${ACROSS} ${TRIPS / ACROSS}`} className="block w-full">
        <defs>
          <pattern id="trip" width="1" height="1" patternUnits="userSpaceOnUse">
            <rect x="0.17" y="0.17" width="0.66" height="0.66" fill="#b4c5fa" />
          </pattern>
        </defs>
        <rect width={ACROSS} height={TRIPS / ACROSS} fill="url(#trip)" />
        <path d={CANCELLED_PATH} fill="var(--color-deep)" />
        <path d={GHOST_PATH} fill={AMBER} />
      </svg>
      <div className="chart-totals">
        {(
          [
            ['9,894', 'ran', '#b4c5fa'],
            ['98', 'cancelled', 'var(--color-deep)'],
            ['8', 'ghosts', AMBER],
          ] as const
        ).map(([count, name, colour]) => (
          <span key={name}>
            <b>{count}</b>
            <span>
              <i style={{ background: colour }} />
              {name}
            </span>
          </span>
        ))}
      </div>
    </Chart>
  );
}

// Gap in solved tasks, our harness minus the reference, in percentage points,
// with its 95% interval.
const HARNESS_RUNS = [
  { name: 'Frozen test', gap: -6.7, low: -13.3, high: 0 },
  { name: 'Repeat run', gap: -4.2, low: -20.8, high: 10.4 },
  { name: 'Shorter history', gap: -10.4, low: -25, high: 2.1 },
  { name: 'On Gemini', gap: -18.8, low: -35.4, high: -6.2 },
  { name: 'Later, Gemini', gap: 8.3, low: -8.3, high: 22.9 },
  { name: 'Later, Glimmer', gap: -8.3, low: -18.8, high: 2.1 },
];
const GAP_MIN = -38;
const GAP_MAX = 26;
const gapAt = (value: number) => `${((value - GAP_MIN) / (GAP_MAX - GAP_MIN)) * 100}%`;
const signed = (value: number) => (value > 0 ? `+${value}` : `−${Math.abs(value)}`);

function Harness() {
  return (
    <Chart
      label={`Gap in solved tasks, our harness minus the reference, in points: ${HARNESS_RUNS.map((r) => `${r.name} ${signed(r.gap)}, 95% interval ${r.low} to ${r.high}`).join('; ')}.`}
      note="Gap in share of tasks solved, in points, with 95% intervals. “Later” is a newer version of our harness."
    >
      <div className="chart-gap chart-gap-head">
        <span />
        <div>
          <span style={{ right: `calc(100% - ${gapAt(0)} + 10px)` }}>Reference ahead</span>
          <span style={{ left: `calc(${gapAt(0)} + 10px)` }}>Ours</span>
        </div>
        <span />
      </div>
      {HARNESS_RUNS.map((run) => (
        <div key={run.name} className="chart-gap">
          <span>{run.name}</span>
          <div>
            <em style={{ left: gapAt(0) }} />
            <i
              style={{ left: gapAt(run.low), right: `calc(100% - ${gapAt(run.high)})` }}
              className="chart-range"
            />
            <i style={{ left: gapAt(run.gap) }} className="chart-dot" />
          </div>
          <b>{signed(run.gap)}</b>
        </div>
      ))}
    </Chart>
  );
}

function MealPlanner() {
  const steps = [
    ['First run', 10],
    ['Better portions', 41],
    ['Fallback meals', 47],
    ['Cooking fat counted', 72],
  ] as const;
  return (
    <Chart
      label="Meal plans on target out of 72: 10 on the first run, 41 after better portions, 47 after fallback meals and all 72 after counting cooking fat."
      note="One square is one test plan. Blue meets its calorie and nutrient targets."
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
        {steps.map(([name, count]) => (
          <div key={name}>
            <b className="text-[26px] leading-tight">{count}</b>
            <span className="mb-2 block text-[15px] leading-tight">{name}</span>
            <Waffle cells={[...repeat(count, BRAND), ...repeat(72 - count, EMPTY)]} columns={12} />
          </div>
        ))}
      </div>
    </Chart>
  );
}

function Wildfire() {
  const share = (value: number) => value / 0.056;
  return (
    <Chart
      label="How far the score moves: 0.035 to 0.056 when the held-out region changes, and 0.014 when the model changes."
      note="Range of the mean AUC score for three baseline models, over eight ways to hold out regions."
    >
      <p className="mb-5 font-semibold">How far the score moves when you change…</p>
      <div className="chart-bar">
        <span>the region held out</span>
        <div>
          <i
            style={{
              width: 'calc(100% - 7.5em)',
              background: `linear-gradient(90deg, ${BRAND} ${share(0.035) * 100}%, ${QUIET} 0)`,
            }}
          />
          <b>0.035 to 0.056</b>
        </div>
      </div>
      <div className="chart-bar">
        <span>the model</span>
        <div>
          <i
            style={{
              width: `calc((100% - 7.5em) * ${share(0.014)})`,
              background: 'var(--color-deep)',
            }}
          />
          <b>0.014</b>
        </div>
      </div>
    </Chart>
  );
}

const KIVA_YEARS = [
  [2021, 1.97, 2.63],
  [2022, 2.12, 3.36],
  [2023, 2.5, 3.48],
  [2024, 2.74, 4.04],
  [2025, 2.58, 3.67],
] as const;

function Kiva() {
  const height = (value: number) => `${(value / 4.4) * 100}%`;
  return (
    <Chart
      label={`Slow loans caught, compared with a random pick, history then flag: ${KIVA_YEARS.map(([y, a, b]) => `${y} ${a} and ${b} times`).join('; ')}.`}
      note="Times as many of the slowest loans caught as a random pick would."
    >
      <Key
        items={[
          [QUIET, 'Looking at history'],
          [BRAND, 'Our flag'],
        ]}
      />
      <div className="chart-columns">
        <em style={{ bottom: height(1) }}>
          <span>random, 1</span>
        </em>
        {KIVA_YEARS.map(([year, history, flag]) => (
          <div key={year}>
            <i style={{ height: height(history), background: QUIET }}>
              <b>{history.toFixed(1)}</b>
            </i>
            <i style={{ height: height(flag), background: BRAND }}>
              <b>{flag.toFixed(1)}</b>
            </i>
          </div>
        ))}
      </div>
      <div className="chart-years">
        {KIVA_YEARS.map(([year]) => (
          <span key={year}>{year}</span>
        ))}
      </div>
    </Chart>
  );
}

function FarmLens() {
  const crops = [
    ['Canola', 99, 'organic carbon', 84],
    ['Olives', 96, 'organic carbon', 84],
    ['Lucerne', 95, 'temperature', 81],
  ] as const;
  return (
    <Chart
      label={`Screening scores for a point near Dubbo: ${crops.map(([c, s, r, w]) => `${c} ${s} of 100, weakest on ${r} at ${w}`).join('; ')}.`}
      note="A point near Dubbo, NSW. Scores screen a crop; they are not chances of success."
    >
      <div className="space-y-5">
        {crops.map(([crop, score, reason, weakest]) => (
          <div key={crop}>
            <p className="flex items-baseline justify-between">
              <span className="font-semibold">{crop}</span>
              <b className="text-[26px] leading-none">{score}</b>
            </p>
            <div className="relative mt-2 h-3 rounded-full bg-line">
              <i
                className="absolute inset-y-0 left-0 rounded-full bg-brand"
                style={{ width: `${score}%` }}
              />
              <i
                className="absolute -inset-y-1 w-1 rounded-full bg-alert"
                style={{ left: `${weakest}%` }}
              />
            </div>
            <p className="mt-1.5 text-[15px] text-soft">
              Weakest: {reason}, {weakest}
            </p>
          </div>
        ))}
      </div>
    </Chart>
  );
}

function SpecPilot() {
  return (
    <Chart
      label="Where the right clause lands for 129 questions: 67 first, 17 in places two to five, 8 in places six to ten and 37 not in the top ten."
      note="Where the right clause lands in search, one square per question (129)."
    >
      <Waffle
        cells={[
          ...repeat(67, BRAND),
          ...repeat(17, QUIET),
          ...repeat(8, '#c9d6fb'),
          ...repeat(37, EMPTY),
        ]}
        columns={15}
      />
      <div className="mt-5">
        <Key
          items={[
            [BRAND, 'First, 67'],
            [QUIET, 'Top five, 17'],
            ['#c9d6fb', 'Top ten, 8'],
            [EMPTY, 'Missed, 37'],
          ]}
        />
      </div>
    </Chart>
  );
}

const FINDINGS: Record<string, () => ReactNode> = {
  'text-to-sql': TextToSql,
  'agent-harness': Harness,
  'transit-lakehouse': Transit,
  'fire-prediction': Wildfire,
  'meal-planner': MealPlanner,
  farmlens: FarmLens,
  kiva: Kiva,
  specpilot: SpecPilot,
};

/** The chart for a selected project, by its id in selectedWork.ts. */
export default function FindingChart({ id }: { id: string }) {
  const Finding = FINDINGS[id];
  return Finding ? <Finding /> : null;
}
