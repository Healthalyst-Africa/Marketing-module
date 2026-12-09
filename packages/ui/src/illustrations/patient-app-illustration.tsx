import {
  ILLUSTRATION_COLOURS,
  ILLUSTRATION_DETAIL_STROKE,
  ILLUSTRATION_STROKE,
} from "./illustration-colours";

/**
 * A smartphone showing a map with a location pin, for a patient finding
 * nearby care and booking it from their phone. Drawn for Okrena Health in the
 * style of GitLab SVGs (MIT; licence in `illustration-colours.ts`).
 */
export function PatientAppIllustration({ className }: { className?: string }) {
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
      <path d="M112 48a42 42 0 0110 28" {...ILLUSTRATION_STROKE} />
      {/* The phone. */}
      <rect
        x="46"
        y="26"
        width="50"
        height="92"
        rx="8"
        fill={ILLUSTRATION_COLOURS.surface}
      />
      <path
        d="M96 58V34a8 8 0 00-8-8H54a8 8 0 00-8 8v76a8 8 0 008 8h34a8 8 0 008-8V72"
        {...ILLUSTRATION_STROKE}
      />
      {/* The map on its screen. */}
      <rect
        x="52"
        y="38"
        width="38"
        height="62"
        rx="3"
        fill={ILLUSTRATION_COLOURS.accentSubtle}
      />
      <path
        d="M52 56l12 7 10-5 16 8M52 86l14-6 12 6 12-5"
        {...ILLUSTRATION_DETAIL_STROKE}
      />
      {/* The location pin. */}
      <path
        d="M71 84c-9-10-13-16-13-22a13 13 0 0126 0c0 6-4 12-13 22z"
        fill={ILLUSTRATION_COLOURS.primary}
      />
      <path
        d="M84 62c0 6-4 12-13 22-9-10-13-16-13-22a13 13 0 0118-12"
        {...ILLUSTRATION_STROKE}
      />
      <circle cx="71" cy="61" r="4.5" fill={ILLUSTRATION_COLOURS.surface} />
      <circle cx="98" cy="30" r="4" fill={ILLUSTRATION_COLOURS.accent} />
      <path d="M65 110h12" {...ILLUSTRATION_DETAIL_STROKE} />
    </svg>
  );
}
