import { useId } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * Beams falling from beyond the two top corners, on a 1440 × 900 canvas.
 * Each is a wedge from a source point to two points past the bottom edge.
 */
const LEFT_SOURCE = { x: -260, y: -340 } as const;
const RIGHT_SOURCE = { x: 1700, y: -340 } as const;
const LEFT_BEAMS = [
  [40, 250],
  [430, 610],
  [820, 1080],
  [1290, 1420],
] as const;
const RIGHT_BEAMS = [
  [1420, 1180],
  [1010, 880],
  [640, 380],
  [150, 30],
] as const;

/**
 * Soft beams of light crossing a brand field from its two top corners, with
 * a faint glow low in the middle where a picture can sit. Decorative and
 * hidden from assistive technology. It takes the current text colour (white
 * on a dark field reads as light), so set it with a text colour class, and
 * fills its positioned parent.
 */
export function LightRaysIllustration({ className }: { className?: string }) {
  const identifier = useId().replaceAll(":", "");
  const leftFade = `${identifier}-left-fade`;
  const rightFade = `${identifier}-right-fade`;
  const glow = `${identifier}-glow`;
  const soften = `${identifier}-soften`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMin slice"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className
      )}
    >
      <defs>
        <linearGradient
          id={leftFade}
          gradientUnits="userSpaceOnUse"
          x1={LEFT_SOURCE.x}
          y1={LEFT_SOURCE.y}
          x2="1000"
          y2="900"
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="0.13" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={rightFade}
          gradientUnits="userSpaceOnUse"
          x1={RIGHT_SOURCE.x}
          y1={RIGHT_SOURCE.y}
          x2="440"
          y2="900"
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="0.13" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <filter id={soften} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <radialGradient
          id={glow}
          gradientUnits="userSpaceOnUse"
          cx="720"
          cy="760"
          r="620"
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="0.14" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g filter={`url(#${soften})`}>
        {LEFT_BEAMS.map(([startX, endX]) => (
          <path
            key={`left-${startX}`}
            d={`M${LEFT_SOURCE.x} ${LEFT_SOURCE.y}L${startX} 1000L${endX} 1000Z`}
            fill={`url(#${leftFade})`}
          />
        ))}
        {RIGHT_BEAMS.map(([startX, endX]) => (
          <path
            key={`right-${startX}`}
            d={`M${RIGHT_SOURCE.x} ${RIGHT_SOURCE.y}L${startX} 1000L${endX} 1000Z`}
            fill={`url(#${rightFade})`}
          />
        ))}
      </g>
      <rect width="1440" height="900" fill={`url(#${glow})`} />
    </svg>
  );
}
