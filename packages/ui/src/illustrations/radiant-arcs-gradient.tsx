"use client";

import { useRef, type CSSProperties } from "react";
import { FULL_MOTION_QUERY, gsap, useGSAP } from "@okrenahealth/ui/lib/motion";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** How much the rings grow at the top of a breath. */
const BREATH_SCALE = 1.045;

/** Seconds for one breath out (and again for one breath in). */
const BREATH_DURATION = 7;

/**
 * Keeps the gradient and transform origin at the same visual position after
 * extending the animated field's vertical bleed from 6% to 10%.
 */
const FIELD_CENTRE_POSITION_PERCENTAGE = 96.6667;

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
 * Builds the gradient's colour stops, each a percentage of the field's width.
 */
function toColourStops(stops: readonly RadiantArcsStop[]) {
  return stops.map((stop) => `${stop.colour} ${stop.distance}cqw`).join(", ");
}

/**
 * A brand field lit from below: a glow centred just under the bottom edge,
 * crossed by crisp concentric rings that slowly breathe outwards and back.
 * GSAP breathes the painted layer with a sine ease; only its transform
 * changes, so the graphics card moves it without repainting. Pure CSS (a radial gradient sized from the field's width), so it scales to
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

  const container = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const fieldCentrePosition = `calc(${FIELD_CENTRE_POSITION_PERCENTAGE}% + ${centreBelowBottom}cqw)`;

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add(FULL_MOTION_QUERY, () => {
        gsap.to(field.current, {
          scale: BREATH_SCALE,
          duration: BREATH_DURATION,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
      return () => motion.revert();
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 [container-type:size]",
        className
      )}
    >
      <div
        ref={field}
        className="absolute -inset-y-[10%] inset-x-0 will-change-transform"
        style={
          {
            backgroundImage: `radial-gradient(circle at 50% ${fieldCentrePosition}, ${toColourStops(softenedStops)})`,
            // Breathe out from the glow's centre, so the rings grow evenly.
            transformOrigin: `50% ${fieldCentrePosition}`,
          } as CSSProperties
        }
      />
    </div>
  );
}
