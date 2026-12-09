import { useId } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/*
 * Africa and Madagascar on a 100 by 100 grid, from about 130 coastal points
 * (longitude 18.2° W to 51.8° E, latitude 37.8° N to 35.2° S). It only
 * shapes a dot field, so the coast is accurate to about a degree.
 */
const AFRICA_OUTLINE =
  "M17.6 2.7 23.9 3.4 30.3 1.4 37.4 1.2 40.0 0.7 41.9 1.2 40.6 4.8 42.1 6.3 44.9 6.7 48.0 8.5 53.1 10.3 54.6 9.3 54.6 7.8 58.1 6.8 61.7 8.2 68.7 9.0 72.1 8.9 72.4 10.8 74.0 13.4 75.3 14.8 76.9 19.0 78.7 21.6 79.1 24.9 81.1 27.1 82.4 30.4 84.9 32.2 87.0 34.0 87.9 35.5 89.7 37.5 92.6 37.0 96.0 36.3 99.3 35.6 99.0 37.5 98.1 40.8 95.4 44.9 92.6 48.2 90.7 49.0 87.4 52.1 85.4 54.1 82.7 57.3 81.6 60.3 82.1 63.0 83.7 66.2 83.9 68.9 84.1 72.3 81.9 74.8 78.7 76.4 75.7 78.9 76.6 82.1 76.7 84.7 73.1 86.6 72.6 87.4 73.0 88.6 72.3 91.0 70.3 92.7 69.0 94.4 65.9 97.0 62.6 98.4 58.3 98.4 54.6 99.5 52.3 98.6 52.3 98.2 51.6 96.4 50.7 93.4 49.6 91.0 47.7 88.2 46.7 83.2 45.1 80.4 42.9 75.5 42.9 73.4 43.9 70.8 45.1 69.0 45.7 66.6 44.9 63.8 43.6 60.0 42.9 58.4 41.1 56.4 39.3 53.7 39.4 51.2 39.7 48.4 39.9 46.3 37.9 45.1 36.0 45.8 34.6 45.9 32.4 43.2 30.9 43.0 27.7 43.4 25.7 44.1 23.1 45.3 20.3 44.5 16.7 45.5 15.1 45.8 12.7 44.4 10.6 43.2 8.3 41.6 7.1 40.1 6.4 38.8 4.6 36.8 3.7 35.5 2.0 33.2 1.0 31.6 2.4 29.9 2.7 27.8 3.1 27.0 2.4 24.9 1.7 23.3 2.4 21.0 3.7 18.9 5.3 16.0 7.6 13.6 10.0 13.2 12.0 11.4 12.3 10.1 12.0 8.8 13.9 6.2 15.1 5.8 16.3 5.2 17.1 3.6Z" +
  "M96.4 68.2 97.7 71.5 98.1 73.0 96.7 75.1 95.9 79.0 94.3 83.6 93.3 85.9 90.6 86.8 88.7 85.9 88.3 83.8 87.9 81.2 89.4 78.6 89.1 76.2 89.4 74.0 91.6 73.4 93.7 71.6 94.7 70.1Z";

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
          width="1.5"
          height="1.5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="0.75" cy="0.75" r="0.48" fill="currentColor" />
        </pattern>
      </defs>
      <path d={AFRICA_OUTLINE} fill={`url(#${patternIdentifier})`} />
    </svg>
  );
}
