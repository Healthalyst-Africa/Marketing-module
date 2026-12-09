import {
  ILLUSTRATION_COLOURS,
  ILLUSTRATION_DETAIL_STROKE,
  ILLUSTRATION_STROKE,
  ILLUSTRATION_SURFACE_STROKE,
} from "./illustration-colours";

/**
 * A heart with a pulse line over a patient chart, for specialist clinics such
 * as cardiology. Drawn for Okrena Health in the style of GitLab SVGs (MIT;
 * licence in `illustration-colours.ts`).
 */
export function SpecialistClinicIllustration({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 144 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="144" height="144" rx="72" fill={ILLUSTRATION_COLOURS.base} />
      <path d="M30 74a42 42 0 0114-31" {...ILLUSTRATION_STROKE} />
      {/* The chart. */}
      <rect
        x="40"
        y="32"
        width="56"
        height="74"
        rx="6"
        fill={ILLUSTRATION_COLOURS.surface}
      />
      <path
        d="M96 60V38a6 6 0 00-6-6H46a6 6 0 00-6 6v62a6 6 0 006 6h20"
        {...ILLUSTRATION_STROKE}
      />
      <path d="M50 46h24M50 56h34M50 66h18" {...ILLUSTRATION_DETAIL_STROKE} />
      {/* The heart. */}
      <path
        d="M88 114c-16-10-24-18-24-28a12 12 0 0124-4 12 12 0 0124 4c0 10-8 18-24 28z"
        fill={ILLUSTRATION_COLOURS.primary}
      />
      <path
        d="M112 86c0 10-8 18-24 28-16-10-24-18-24-28a12 12 0 0124-4 12 12 0 0118-6"
        {...ILLUSTRATION_STROKE}
      />
      <path d="M70 92h8l4-8 6 14 4-6h12" {...ILLUSTRATION_SURFACE_STROKE} />
      <circle cx="110" cy="40" r="4" fill={ILLUSTRATION_COLOURS.accent} />
    </svg>
  );
}
