import {
  ILLUSTRATION_COLOURS,
  ILLUSTRATION_DETAIL_STROKE,
  ILLUSTRATION_STROKE,
  ILLUSTRATION_SURFACE_STROKE,
} from "./illustration-colours";

/**
 * A small community health post with a pitched roof and a tree beside it, for
 * primary health centres. Drawn for Okrena Health in the style of GitLab SVGs
 * (MIT; licence in `illustration-colours.ts`).
 */
export function PrimaryHealthCentreIllustration({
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
      <path d="M114 70a42 42 0 00-12-28" {...ILLUSTRATION_STROKE} />
      {/* The tree. */}
      <circle
        cx="104"
        cy="78"
        r="12"
        fill={ILLUSTRATION_COLOURS.accentSubtle}
      />
      <path d="M116 78a12 12 0 11-6-10.4" {...ILLUSTRATION_STROKE} />
      <path d="M104 86v18" {...ILLUSTRATION_STROKE} />
      {/* The building and its roof. */}
      <path d="M38 104V68h50v36H38z" fill={ILLUSTRATION_COLOURS.surface} />
      <path d="M88 84V68H38v36h50" {...ILLUSTRATION_STROKE} />
      <path d="M32 70l31-26 31 26H32z" fill={ILLUSTRATION_COLOURS.primary} />
      <path d="M94 70L63 44 32 70" {...ILLUSTRATION_STROKE} />
      {/* The cross sign. */}
      <path d="M63 52v10m-5-5h10" {...ILLUSTRATION_SURFACE_STROKE} />
      {/* The door and window. */}
      <path d="M56 104V86h14v18H56z" fill={ILLUSTRATION_COLOURS.accent} />
      <path d="M56 104V86h14v10" {...ILLUSTRATION_STROKE} />
      <path
        d="M44 78h6v6h-6v-6zm32 0h6v6h-6v-6z"
        {...ILLUSTRATION_DETAIL_STROKE}
      />
      <path d="M28 104h4m84 0h4" {...ILLUSTRATION_STROKE} />
    </svg>
  );
}
