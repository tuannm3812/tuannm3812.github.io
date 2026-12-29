import type { ReactNode } from 'react';

/**
 * Section heading (clean redesign, 13 Dec): one large medium-weight title, an
 * optional plain intro line, and at most one quiet note on the right. The
 * handwritten eyebrows are gone; Caveat stays only in each page's h1.
 */
export default function SectionHeading({
  title,
  intro,
  id,
  aside,
}: {
  title: string;
  intro?: string;
  id?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="max-w-3xl space-y-3">
        <h2 id={id} className="section-title">
          {title}
        </h2>
        {intro && <p className="text-lg text-slate-600 dark:text-slate-400">{intro}</p>}
      </div>
      {aside && (
        <span className="shrink-0 pb-2 text-[15px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
          {aside}
        </span>
      )}
    </div>
  );
}
