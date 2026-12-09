"use client";

import { useEffect, useRef, useState } from "react";

/** How long a figure takes to count up, in milliseconds. */
const COUNT_DURATION = 1600;

/** The pause between one figure starting and the next, in milliseconds. */
const STAGGER_DELAY = 120;

/** Splits "120+" into "", 120 and "+", so only the number counts. */
function splitFigure(value: string) {
  const match = /^(\D*)(\d[\d,]*)(.*)$/.exec(value);
  if (!match) return null;
  const [, prefix = "", digits = "", suffix = ""] = match;
  return { prefix, target: Number(digits.replaceAll(",", "")), suffix };
}

/** Starts fast and settles gently on the final number. */
function easeOutCubic(progress: number) {
  return 1 - (1 - progress) ** 3;
}

/**
 * A headline figure that counts up from zero the first time it scrolls into
 * view. The server renders the final value, assistive technology always
 * reads the final value, and the figure stays still under reduced motion.
 * An invisible copy of the final value holds the width, so nothing shifts
 * while it counts.
 */
export function CountingFigure({
  value,
  order,
}: {
  value: string;
  /** The figure's position in its row, used to stagger the start. */
  order: number;
}) {
  const figure = splitFigure(value);
  const elementReference = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const element = elementReference.current;
    const countedFigure = splitFigure(value);
    if (!countedFigure || !element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { target } = countedFigure;
    let animationFrame = 0;
    let startTimeout = 0;
    setCurrent(0);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        intersectionObserver.disconnect();
        startTimeout = window.setTimeout(() => {
          const startTime = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - startTime) / COUNT_DURATION, 1);
            setCurrent(Math.round(easeOutCubic(progress) * target));
            if (progress < 1) animationFrame = requestAnimationFrame(step);
          };
          animationFrame = requestAnimationFrame(step);
        }, order * STAGGER_DELAY);
      },
      { threshold: 0.6 }
    );
    intersectionObserver.observe(element);

    return () => {
      intersectionObserver.disconnect();
      window.clearTimeout(startTimeout);
      cancelAnimationFrame(animationFrame);
    };
  }, [value, order]);

  if (!figure) return value;

  const shown =
    current === null
      ? value
      : `${figure.prefix}${current.toLocaleString("en-GB")}${figure.suffix}`;

  return (
    <span ref={elementReference} className="inline-grid tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {shown}
      </span>
    </span>
  );
}
