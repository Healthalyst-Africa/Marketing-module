import { useId } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * A faint field of small medical crosses on a 28 px grid that fades in from
 * the left, so text on the left stays clear. Decorative and hidden from
 * assistive technology.
 *
 * Place it inside a positioned, clipped container (`relative overflow-hidden`)
 * and put the content above it. Its colour comes from `className` through
 * `currentColor`, for example `text-primary-foreground` on a green band or
 * `text-primary` on a light panel; the crosses stay at 9% of that colour.
 */
export function CrossPatternIllustration({
  className,
}: {
  className?: string;
}) {
  const identifierPrefix = useId().replace(/[^a-zA-Z0-9]/g, "");
  const patternIdentifier = `${identifierPrefix}-crosses`;
  const fadeIdentifier = `${identifierPrefix}-fade`;
  const fadeMaskIdentifier = `${identifierPrefix}-fade-mask`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className
      )}
    >
      <defs>
        <pattern
          id={patternIdentifier}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M14 10v8M10 14h8"
            stroke="currentColor"
            strokeOpacity="0.09"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </pattern>
        <linearGradient id={fadeIdentifier} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.25" stopColor="white" stopOpacity="0" />
          <stop offset="0.8" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id={fadeMaskIdentifier}>
          <rect width="100%" height="100%" fill={`url(#${fadeIdentifier})`} />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={`url(#${patternIdentifier})`}
        mask={`url(#${fadeMaskIdentifier})`}
      />
    </svg>
  );
}
