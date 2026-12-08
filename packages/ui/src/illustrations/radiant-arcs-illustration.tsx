import { cn } from "@okrenahealth/ui/lib/utilities";

/** Radii of the rings, outermost first, on a 1440 × 960 canvas. */
const RING_RADII = [1040, 860, 690, 530, 380] as const;

/**
 * Wide concentric rings rising from below the bottom edge, each a faint
 * layer over the last, so a brand field looks lit from beneath, as in the
 * Figma hero. Decorative and hidden from assistive technology. It takes the
 * current text colour, so set it with a text colour class, and fills its
 * positioned parent.
 */
export function RadiantArcsIllustration({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 960"
      preserveAspectRatio="xMidYMax slice"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className
      )}
    >
      {RING_RADII.map((radius) => (
        <circle
          key={radius}
          cx="720"
          cy="1060"
          r={radius}
          fill="currentColor"
          fillOpacity="0.3"
        />
      ))}
    </svg>
  );
}
