import { useId } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/*
 * A simplified outline of Africa and Madagascar on a 100 by 100 grid,
 * traced from a handful of coastal points. It only shapes a dot field, so
 * small inaccuracies do not show.
 */
const AFRICA_OUTLINE =
  "M17 1.4L40 0l1.4 5.6 12.9 2.7 7.1-1.4 10 1.4 2.9 4.2L80 26.4l7.1 8.3h11.5v2.8l-4.3 8.3-10 8.4-1.4 11.1v6.9l-7.2 12.5-4.3 7-7.1 6.9-10 1.4-2.9-4.2-4.3-8.3-4.2-12.5 1.4-6.9-1.4-9.8-4.3-6.9v-5.6l-5.7-2.7-10 1.3-8.6 1.4-7.2-5.5-5.7-8.4v-9.7l5.7-8.3 4.3-4.2z" +
  "M88.6 69.4l8.5 2.8-4.2 13.9-4.3-2.8z";

/**
 * A dotted map of Africa, for dark brand panels about the continent. It fills
 * its box, keeps its proportions and takes its colour from `currentColor`;
 * set the colour faint, since it sits behind content. Decorative only.
 */
export function AfricaDotsIllustration({ className }: { className?: string }) {
  const patternIdentifier = `${useId().replace(/[^a-zA-Z0-9]/g, "")}-dots`;

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none", className)}
    >
      <defs>
        <pattern
          id={patternIdentifier}
          width="1.6"
          height="1.6"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="0.8" cy="0.8" r="0.42" fill="currentColor" />
        </pattern>
      </defs>
      <path d={AFRICA_OUTLINE} fill={`url(#${patternIdentifier})`} />
    </svg>
  );
}
