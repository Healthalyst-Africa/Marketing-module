import {
  ILLUSTRATION_COLOURS,
  ILLUSTRATION_STROKE,
  ILLUSTRATION_SURFACE_STROKE,
} from "./illustration-colours";

/**
 * A stethoscope, for clinics and general practice. Drawn for Okrena Health in
 * the style of GitLab SVGs (MIT; licence in `illustration-colours.ts`).
 */
export function ClinicIllustration({ className }: { className?: string }) {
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
      <path d="M114 70a42 42 0 00-12-28" {...ILLUSTRATION_STROKE} />
      {/* The ear tubes, joining at the neck. */}
      <path
        d="M48 30v24a18 18 0 0036 0V30"
        stroke={ILLUSTRATION_COLOURS.stroke}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="48" cy="28" r="4" fill={ILLUSTRATION_COLOURS.accent} />
      <circle cx="84" cy="28" r="4" fill={ILLUSTRATION_COLOURS.accent} />
      {/* The tube down to the chest piece. */}
      <path
        d="M66 72v14a20 20 0 0020 20h4a14 14 0 0014-14v-6"
        stroke={ILLUSTRATION_COLOURS.stroke}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* The chest piece. */}
      <circle cx="104" cy="74" r="13" fill={ILLUSTRATION_COLOURS.primary} />
      <path d="M117 74a13 13 0 11-4-9.4" {...ILLUSTRATION_STROKE} />
      <circle cx="104" cy="74" r="5" {...ILLUSTRATION_SURFACE_STROKE} />
    </svg>
  );
}
