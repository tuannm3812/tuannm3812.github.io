import { ORG_LOGOS, logoMask } from '../data/orgLogos';

/** An employer or university logo, painted in brand blue so they read as one set. */
export default function OrgLogo({ id, size = 44 }: { id?: string; size?: number }) {
  const logo = id ? ORG_LOGOS[id] : undefined;
  if (!id || !logo) return null;
  const mask = `url(${logoMask(id)}) left center / contain no-repeat`;
  return (
    <span
      role="img"
      aria-label={`${logo.name} logo`}
      className="block flex-none bg-brand"
      style={{ width: size, height: size, mask, WebkitMask: mask }}
    />
  );
}
