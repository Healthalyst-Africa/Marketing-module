import {
  ILLUSTRATION_COLOURS,
  ILLUSTRATION_STROKE,
} from "./illustration-colours";

/**
 * Two people side by side, for patients and individuals looking after their
 * own care. Drawn for Okrena Health in the style of GitLab SVGs (MIT; licence
 * in `illustration-colours.ts`).
 */
export function PatientsIllustration({ className }: { className?: string }) {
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
      {/* The person behind, in the accent. */}
      <circle cx="90" cy="50" r="12" fill={ILLUSTRATION_COLOURS.surface} />
      <path d="M102 50a12 12 0 11-5-9.7" {...ILLUSTRATION_STROKE} />
      <path
        d="M70 104V90a20 20 0 0140 0v14H70z"
        fill={ILLUSTRATION_COLOURS.accent}
      />
      <path d="M110 100V90a20 20 0 00-31-16.7" {...ILLUSTRATION_STROKE} />
      {/* The person in front, in the brand colour. */}
      <circle cx="58" cy="58" r="13" fill={ILLUSTRATION_COLOURS.surface} />
      <path d="M71 58a13 13 0 11-5.4-10.5" {...ILLUSTRATION_STROKE} />
      <path
        d="M34 106V96a24 24 0 0148 0v10H34z"
        fill={ILLUSTRATION_COLOURS.primary}
      />
      <path d="M82 102v-6a24 24 0 00-48 0v10" {...ILLUSTRATION_STROKE} />
    </svg>
  );
}
