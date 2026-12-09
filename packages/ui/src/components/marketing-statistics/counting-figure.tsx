"use client";

import { useRef } from "react";
import { FULL_MOTION_QUERY, gsap, useGSAP } from "@okrenahealth/ui/lib/motion";

/** Seconds a figure takes to count up. */
const COUNT_DURATION = 1.8;

/** Seconds between one figure starting and the next. */
const STAGGER_DELAY = 0.12;

/** Splits "120+" into "", 120 and "+", so only the number counts. */
function splitFigure(value: string) {
  const match = /^(\D*)(\d[\d,]*)(.*)$/.exec(value);
  if (!match) return null;
  const [, prefix = "", digits = "", suffix = ""] = match;
  return { prefix, target: Number(digits.replaceAll(",", "")), suffix };
}

/**
 * A headline figure that counts up from zero, easing out, the first time it
 * scrolls into view. GSAP writes the number straight into the page, so
 * React does not re-render on every frame. The server renders the final
 * value, assistive technology always reads the final value, and the figure
 * stays still under reduced motion. An invisible copy of the final value
 * holds the width, so nothing shifts while it counts.
 */
export function CountingFigure({
  value,
  order,
}: {
  value: string;
  /** The figure's position in its row, used to stagger the start. */
  order: number;
}) {
  const container = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const figure = splitFigure(value);
      const counterElement = counter.current;
      if (!figure || !counterElement) return;

      const motion = gsap.matchMedia();
      motion.add(FULL_MOTION_QUERY, () => {
        const progress = { current: 0 };
        const render = () => {
          counterElement.textContent = `${figure.prefix}${Math.round(
            progress.current
          ).toLocaleString("en-GB")}${figure.suffix}`;
        };
        render();
        gsap.to(progress, {
          current: figure.target,
          duration: COUNT_DURATION,
          delay: order * STAGGER_DELAY,
          ease: "power3.out",
          onUpdate: render,
          scrollTrigger: {
            trigger: container.current,
            start: "top 85%",
            once: true,
          },
        });
        return () => {
          counterElement.textContent = value;
        };
      });
      return () => motion.revert();
    },
    { scope: container, dependencies: [value, order] }
  );

  if (!splitFigure(value)) return value;

  return (
    <span ref={container} className="inline-grid tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span
        ref={counter}
        aria-hidden="true"
        className="col-start-1 row-start-1"
      >
        {value}
      </span>
    </span>
  );
}
