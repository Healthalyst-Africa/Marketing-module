"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PauseIcon, PlayIcon } from "@okrenahealth/icons";
import { ActionButton } from "@okrenahealth/ui/components/action-button";
import { SHOW_MOTION_CONTROLS } from "@okrenahealth/ui/config/motion-controls";
import {
  FULL_MOTION_QUERY,
  REDUCED_MOTION_QUERY,
  gsap,
  useGSAP,
} from "@okrenahealth/ui/lib/motion";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** Time between pulses; each pulse reaches every destination at once. */
const PULSE_INTERVAL_IN_MILLISECONDS = 2400;

/** How long the destinations stay lit after a pulse is sent. */
const LIT_DURATION_IN_MILLISECONDS = 1700;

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
 * The motion layer of `MarketingHubDiagram`. It wraps the server-rendered
 * diagram, marks the signal as arrived through `data-signal` (the diagram's
 * own classes light every node up), and draws the signals travelling along
 * every connector together, the hub's pulse and the pause control.
 *
 * The first time the diagram scrolls into view it assembles itself: the hub
 * grows in, the connectors draw outward from it, their end dots appear and
 * the destinations pop in one after another. Only then does the signal loop
 * start. Without scripts, or under reduced motion, the diagram is complete
 * and still.
 */
export function MarketingHubDiagramMotion({
  pauseLabel,
  playLabel,
  tone,
  viewBox,
  aspectClasses,
  connectorPaths,
  hubBoxClasses,
  hubShapeClasses,
  signalPathIndexes,
  className,
  children,
}: {
  pauseLabel: string;
  playLabel: string;
  /** The surface below, so the pause control reads on it. */
  tone: "light" | "brand";
  /** The wide-screen canvas, from the diagram's layout. */
  viewBox: string;
  aspectClasses: string;
  connectorPaths: readonly string[];
  hubBoxClasses: string;
  /** The hub's corner rounding, so its pulse matches its shape. */
  hubShapeClasses: string;
  /** Send the signal along only these connectors; all when omitted. */
  signalPathIndexes?: readonly number[];
  className?: string;
  children: ReactNode;
}) {
  const diagramReference = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [signalCount, setSignalCount] = useState(0);
  const [isLit, setIsLit] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const isRunning =
    hasEntered && !prefersReducedMotion && !isPaused && !isHeld && isVisible;

  useGSAP(
    () => {
      const diagram = diagramReference.current;
      if (!diagram) {
        return;
      }

      const motion = gsap.matchMedia();
      motion.add(REDUCED_MOTION_QUERY, () => setHasEntered(true));
      motion.add(FULL_MOTION_QUERY, () => {
        const connectors = diagram.querySelectorAll("[data-hub-connector]");
        gsap.set(connectors, { strokeDasharray: 100 });

        gsap
          .timeline({
            scrollTrigger: { trigger: diagram, start: "top 75%", once: true },
            onComplete: () => setHasEntered(true),
          })
          .from("[data-hub-centre] > *", {
            autoAlpha: 0,
            scale: 0.6,
            duration: 0.7,
            ease: "back.out(1.6)",
            clearProps: "opacity,visibility,transform",
          })
          .from(
            connectors,
            {
              strokeDashoffset: 100,
              duration: 0.8,
              ease: "power2.inOut",
              stagger: 0.04,
            },
            "-=0.3"
          )
          .from(
            "[data-hub-connector-end]",
            {
              autoAlpha: 0,
              scale: 0,
              transformOrigin: "50% 50%",
              duration: 0.35,
              ease: "back.out(3)",
              stagger: 0.04,
            },
            "-=0.35"
          )
          .from(
            "[data-hub-destination] > *",
            {
              autoAlpha: 0,
              scale: 0.6,
              y: 16,
              duration: 0.6,
              ease: "back.out(1.7)",
              stagger: 0.07,
              clearProps: "opacity,visibility,transform",
            },
            "-=0.3"
          );
      });

      return () => motion.revert();
    },
    { scope: diagramReference }
  );

  useEffect(() => {
    const diagram = diagramReference.current;

    if (!diagram) {
      return;
    }

    const intersectionObserver = new IntersectionObserver(([entry]) =>
      setIsVisible(entry?.isIntersecting ?? false)
    );
    intersectionObserver.observe(diagram);

    return () => intersectionObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    let unlightTimeout = 0;
    const sendPulse = () => {
      setSignalCount((count) => count + 1);
      setIsLit(true);
      window.clearTimeout(unlightTimeout);
      unlightTimeout = window.setTimeout(
        () => setIsLit(false),
        LIT_DURATION_IN_MILLISECONDS
      );
    };

    sendPulse();
    const interval = window.setInterval(
      sendPulse,
      PULSE_INTERVAL_IN_MILLISECONDS
    );

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(unlightTimeout);
      setIsLit(false);
    };
  }, [isRunning]);

  return (
    <div
      ref={diagramReference}
      data-signal={isLit ? "on" : "off"}
      className={cn("group/hub relative", className)}
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={(focusEvent) => {
        if (!focusEvent.currentTarget.contains(focusEvent.relatedTarget)) {
          setIsHeld(false);
        }
      }}
    >
      {children}
      {!prefersReducedMotion && signalCount > 0 && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0",
            aspectClasses
          )}
        >
          <svg
            focusable="false"
            viewBox={viewBox}
            className="absolute inset-0 hidden size-full lg:block"
          >
            {connectorPaths.map((path, pathIndex) =>
              signalPathIndexes &&
              !signalPathIndexes.includes(pathIndex) ? null : (
                <path
                  key={`signal-${signalCount}-${pathIndex}`}
                  d={path}
                  pathLength={100}
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="12 100"
                  strokeDashoffset="12"
                  className="animate-[marketing-hub-signal_0.9s_ease-in-out_forwards] stroke-accent"
                />
              )
            )}
          </svg>
          <span
            key={`pulse-${signalCount}`}
            className={cn(
              // Centred with auto margins, not a translate: the pulse's `scale`
              // grows around the untranslated box and would drift sideways.
              "absolute inset-x-0 top-0 mx-auto size-44 animate-[marketing-hub-pulse_0.9s_ease-out_forwards] border-2 border-accent lg:right-auto lg:mx-0",
              hubBoxClasses,
              hubShapeClasses
            )}
          />
        </div>
      )}
      {SHOW_MOTION_CONTROLS && !prefersReducedMotion && (
        <div className="mt-6 flex justify-center lg:-mt-12">
          <ActionButton
            type="button"
            variant={tone === "brand" ? "inverseText" : "ghost"}
            size="large"
            onClick={() => setIsPaused((paused) => !paused)}
            leadingIcon={isPaused ? <PlayIcon /> : <PauseIcon />}
          >
            {isPaused ? playLabel : pauseLabel}
          </ActionButton>
        </div>
      )}
    </div>
  );
}
