import { Github, Linkedin, type LucideIcon } from 'lucide-react';
import { MATERIAL_PATHS } from './materialPaths';

// The portfolio's icon set (Mike, 13 Dec 2026): Google's Material Symbols
// (Rounded, Apache-2.0) in brand blue, replacing the Lucide-over-amber-dot set.
// Two looks: "line" (outline glyph, for running content) and "tile" (filled
// glyph in a soft blue rounded tile with the amber dot, for feature lists).
// Material has no brand marks, so GitHub and LinkedIn stay Lucide and Kaggle's
// "k" is drawn here. Glyph paths are generated in ./materialPaths.ts.

const KaggleK: LucideIcon = (({ size = 24, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  >
    <path d="M8 3.5v17" />
    <path d="M17.5 6.5 8.5 14.5" />
    <path d="M11.8 11.8 18 20.5" />
  </svg>
)) as LucideIcon;

const BRAND_ICONS = { linkedin: Linkedin, github: Github, kaggle: KaggleK } satisfies Record<
  string,
  LucideIcon
>;

export type SketchIconName = keyof typeof MATERIAL_PATHS | keyof typeof BRAND_ICONS;

function Glyph({ name, filled, box }: { name: SketchIconName; filled: boolean; box: number }) {
  if (name in BRAND_ICONS) {
    const Icon = BRAND_ICONS[name as keyof typeof BRAND_ICONS];
    const inset = box * 0.14;
    return (
      <Icon
        x={inset}
        y={inset}
        width={box - inset * 2}
        height={box - inset * 2}
        strokeWidth={1.75}
      />
    );
  }
  const paths = MATERIAL_PATHS[name];
  return (
    <svg x={0} y={0} width={box} height={box} viewBox="0 -960 960 960" fill="currentColor">
      <path d={filled ? paths.fill : paths.outline} />
    </svg>
  );
}

export default function SketchIcon({
  name,
  size = 48,
  variant = 'line',
  className = '',
}: {
  name: SketchIconName;
  size?: number;
  variant?: 'line' | 'tile';
  className?: string;
}) {
  if (variant === 'tile') {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size, borderRadius: size * 0.3 }}
        className={`relative inline-flex shrink-0 items-center justify-center bg-[#e8eefe] text-brand dark:bg-[#5b84ff]/15 dark:text-[#8aa8ff] ${className}`}
      >
        <svg viewBox="0 0 48 48" width={size * 0.52} height={size * 0.52} focusable="false">
          <Glyph name={name} filled box={48} />
        </svg>
        <span
          className="absolute rounded-full bg-amber-500 dark:bg-amber-400"
          style={{ width: size * 0.11, height: size * 0.11, top: size * 0.14, right: size * 0.14 }}
        />
      </span>
    );
  }
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 text-brand dark:text-[#8aa8ff] ${className}`}
    >
      <Glyph name={name} filled={false} box={48} />
    </svg>
  );
}
