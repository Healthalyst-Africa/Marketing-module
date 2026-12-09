import type { CSSProperties } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One colour in the gradient, at a distance from its centre. */
export interface RadiantArcsStop {
  colour: string;
  /** Distance from the centre, as a percentage of the field's width. */
  distance: number;
}

/**
 * The gap, in percent of the field's width, between the two colours that
 * meet at a ring's edge: wide enough to avoid a jagged edge, narrow enough
 * to read as a crisp ring.
 */
const RING_EDGE_SOFTNESS = 0.15;

/**
 * Builds the gradient's colour stops. Each length is scaled by
 * `--arcs-scale`, which the breathing animation moves between 1 and a
 * little more, so the rings drift outwards and back.
 */
function toColourStops(stops: readonly RadiantArcsStop[]) {
  return stops
    .map(
      (stop) =>
        `${stop.colour} calc(${stop.distance}cqw * var(--arcs-scale, 1))`
    )
    .join(", ");
}

/**
 * A brand field lit from below: a glow centred just under the bottom edge,
 * crossed by crisp concentric rings that slowly breathe outwards and back.
 * Pure CSS (a radial gradient sized from the field's width), so it scales to
 * any width and costs no download. The motion stops under reduced motion.
 * Decorative and hidden from assistive technology; fills its positioned
 * parent.
 *
 * `stops` run from the centre outwards. To draw a ring's crisp edge, give
 * two stops at the same `distance` with the inside colour first.
 */
export function RadiantArcsGradient({
  stops,
  centreBelowBottom,
  className,
}: {
  stops: readonly RadiantArcsStop[];
  /** How far below the bottom edge the centre sits, in percent of width. */
  centreBelowBottom: number;
  className?: string;
}) {
  const softenedStops = stops.map((stop, stopIndex) => {
    const previous = stops[stopIndex - 1];
    return previous && previous.distance === stop.distance
      ? { ...stop, distance: stop.distance + RING_EDGE_SOFTNESS }
      : stop;
  });

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 [container-type:size]",
        className
      )}
    >
      <div
        className="absolute inset-0 animate-[marketing-arcs-breathe_14s_ease-in-out_infinite] motion-reduce:animate-none"
        style={
          {
            backgroundImage: `radial-gradient(circle at 50% calc(100% + ${centreBelowBottom}cqw), ${toColourStops(softenedStops)})`,
          } as CSSProperties
        }
      />
    </div>
  );
}
