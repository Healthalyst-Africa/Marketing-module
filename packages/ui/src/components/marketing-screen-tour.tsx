"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useMarketingMotionPause } from "@okrenahealth/ui/components/marketing-motion-pause";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * One place the tour visits, in percent of the picture: `left` and `width`
 * of its width, `top` and `height` of its height.
 */
export interface MarketingScreenTourStop {
  left: number;
  top: number;
  width: number;
  height: number;
  /**
   * A `row` of a list is tinted, with a bar at its left edge, as when it is
   * hovered. A `target`, such as a card or a menu item, is ringed, and the
   * pointer, if shown, moves to it and presses it.
   */
  kind: "row" | "target";
}

/** How long the tour takes at each pace, in milliseconds. */
const TOUR_PACES = {
  default: {
    stop: 1900,
    pressableStop: 1100,
    press: 200,
    roundRest: 3000,
    highlightClasses: "duration-700",
    pointerClasses: "duration-1000",
  },
  /** Brisk: for a page of several screens that visitors scan quickly. */
  quick: {
    stop: 950,
    pressableStop: 550,
    press: 130,
    roundRest: 1400,
    highlightClasses: "duration-300",
    pointerClasses: "duration-500",
  },
} as const;

export type MarketingScreenTourPace = keyof typeof TOUR_PACES;
/** Rounds played before the screen stays still (WCAG 2.2.2). */
const ROUND_COUNT = 3;

interface TourMoment {
  /** The stop shown; -1 shows none. */
  stopIndex: number;
  isPressed: boolean;
  pauseInMilliseconds: number;
}

/** Every moment of one round: each stop in turn, then a rest. */
function buildTourMoments(
  stops: readonly MarketingScreenTourStop[],
  hasPointer: boolean,
  pace: MarketingScreenTourPace
) {
  const timing = TOUR_PACES[pace];
  const moments: TourMoment[] = [];

  stops.forEach((stop, stopIndex) => {
    const isPressable = hasPointer && stop.kind === "target";

    moments.push({
      stopIndex,
      isPressed: false,
      pauseInMilliseconds: isPressable ? timing.pressableStop : timing.stop,
    });

    if (isPressable) {
      moments.push({
        stopIndex,
        isPressed: true,
        pauseInMilliseconds: timing.press,
      });
      moments.push({
        stopIndex,
        isPressed: false,
        pauseInMilliseconds: timing.stop - timing.pressableStop,
      });
    }
  });

  moments.push({
    stopIndex: -1,
    isPressed: false,
    pauseInMilliseconds: timing.roundRest,
  });

  return moments;
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}

/**
 * A product screenshot that is quietly used, as if someone were looking
 * through it: a soft highlight moves from stop to stop, tinting list rows
 * or ringing cards, and an optional pointer glides to each card and presses
 * it. It plays a few rounds while on screen, resting between them, then
 * stays plain.
 *
 * `picture` is the screenshot at full width, such as a Next.js `Image`;
 * `pictureWidthInCard` sets its width in percent of the card, so above 100
 * the card shows its left part. It is a picture, hidden from assistive
 * technology; it stays plain under reduced motion and pauses with a
 * surrounding `MarketingMotionPauseProvider`.
 */
export function MarketingScreenTour({
  picture,
  pictureWidthInCard = 100,
  stops,
  hasPointer = false,
  pace = "default",
  startDelayInMilliseconds = 0,
  className,
}: {
  picture: ReactNode;
  pictureWidthInCard?: number;
  stops: readonly MarketingScreenTourStop[];
  hasPointer?: boolean;
  /** `default` is calm; `quick` moves about twice as fast. */
  pace?: MarketingScreenTourPace;
  /** Delay before the first round, to stagger several screens. */
  startDelayInMilliseconds?: number;
  className?: string;
}) {
  const moments = useMemo(
    () => buildTourMoments(stops, hasPointer, pace),
    [stops, hasPointer, pace]
  );
  const finalMomentIndex = moments.length - 1;
  const prefersReducedMotion = usePrefersReducedMotion();
  const sharedPause = useMarketingMotionPause();
  const isPaused = sharedPause?.isPaused ?? false;
  const containerReference = useRef<HTMLDivElement>(null);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [momentIndex, setMomentIndex] = useState(0);
  const [completedRounds, setCompletedRounds] = useState(0);

  useEffect(() => {
    const container = containerReference.current;

    if (!container) {
      return;
    }

    const intersectionObserver = new IntersectionObserver(([entry]) =>
      setIsOnScreen(entry?.isIntersecting ?? false)
    );
    intersectionObserver.observe(container);

    return () => intersectionObserver.disconnect();
  }, []);

  const isFinished = completedRounds >= ROUND_COUNT;
  const canPlay =
    isOnScreen && !prefersReducedMotion && !isPaused && !isFinished;

  useEffect(() => {
    if (!canPlay || hasStarted) {
      return;
    }

    const timeout = window.setTimeout(
      () => setHasStarted(true),
      startDelayInMilliseconds
    );

    return () => window.clearTimeout(timeout);
  }, [canPlay, hasStarted, startDelayInMilliseconds]);

  useEffect(() => {
    if (!canPlay || !hasStarted) {
      return;
    }

    const timeout = window.setTimeout(() => {
      if (momentIndex < finalMomentIndex) {
        setMomentIndex(momentIndex + 1);
        return;
      }

      setCompletedRounds(completedRounds + 1);
      setMomentIndex(0);
    }, moments[momentIndex]?.pauseInMilliseconds ?? 0);

    return () => window.clearTimeout(timeout);
  }, [
    canPlay,
    hasStarted,
    momentIndex,
    finalMomentIndex,
    completedRounds,
    moments,
  ]);

  const isPlaying = hasStarted && !prefersReducedMotion && !isFinished;
  const moment = isPlaying ? moments[momentIndex] : undefined;
  const activeStop = moment ? stops[moment.stopIndex] : undefined;
  /* Between stops the highlight fades where it was, rather than jumping. */
  const [lastStop, setLastStop] = useState(stops[0]);

  if (activeStop && activeStop !== lastStop) {
    setLastStop(activeStop);
  }

  const shownStop = activeStop ?? lastStop;
  const isPressed = moment?.isPressed ?? false;

  return (
    <div
      ref={containerReference}
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative select-none [container-type:inline-size] [&>img]:block [&>img]:w-full",
        className
      )}
      style={{ width: `${pictureWidthInCard}%` }}
    >
      {picture}
      {shownStop && (
        <div
          className={cn(
            "absolute transition-[left,top,width,height,opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)]",
            TOUR_PACES[pace].highlightClasses,
            shownStop.kind === "row"
              ? "bg-primary/[0.06]"
              : "rounded-[0.9cqw] bg-primary/[0.04] ring-[0.25cqw] ring-primary/35",
            activeStop ? "opacity-100" : "opacity-0",
            isPressed && "scale-[0.985]"
          )}
          style={{
            left: `${shownStop.left}%`,
            top: `${shownStop.top}%`,
            width: `${shownStop.width}%`,
            height: `${shownStop.height}%`,
          }}
        >
          {shownStop.kind === "row" && (
            <span className="absolute inset-y-[12%] left-0 w-[0.4cqw] rounded-full bg-primary/60" />
          )}
        </div>
      )}
      {hasPointer && shownStop && (
        <svg
          viewBox="0 0 24 24"
          className={cn(
            "absolute w-[2.6cqw] drop-shadow-[0_0.2cqw_0.4cqw_rgb(6_38_32/0.3)] transition-[left,top,opacity,transform] ease-in-out",
            TOUR_PACES[pace].pointerClasses,
            activeStop ? "opacity-100" : "opacity-0",
            isPressed ? "scale-90" : "scale-100"
          )}
          style={{
            left: `${shownStop.left + shownStop.width * 0.72}%`,
            top: `${shownStop.top + shownStop.height * 0.55}%`,
          }}
        >
          <path
            d="M4 2.5 19.5 13l-7 1.2L9 21z"
            fill="white"
            stroke="rgb(6 38 32)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
