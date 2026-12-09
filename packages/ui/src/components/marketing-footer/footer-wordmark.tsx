"use client";

import { useRef } from "react";
import { FULL_MOTION_QUERY, gsap, useGSAP } from "@okrenahealth/ui/lib/motion";

/**
 * The footer's large wordmark, which runs off the bottom edge. The first
 * time it scrolls into view its letters rise one after another from below
 * that edge. Each letter is its own box so it can move; spaces become
 * non-breaking so they keep their width. Decorative and hidden from
 * assistive technology. Under reduced motion it simply shows.
 */
export function FooterWordmark({ wordmark }: { wordmark: string }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add(FULL_MOTION_QUERY, () => {
        gsap.from("[data-wordmark-letter]", {
          yPercent: 110,
          rotation: 6,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.045,
          scrollTrigger: {
            trigger: container.current,
            start: "top bottom",
            once: true,
          },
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
      className="pointer-events-none mt-6 h-[0.62em] select-none overflow-hidden whitespace-nowrap text-center font-serif text-[clamp(3rem,13.5vw,13.5rem)] leading-none tracking-[-0.03em] text-primary/[0.14]"
    >
      {Array.from(wordmark).map((letter, letterIndex) => (
        <span
          key={letterIndex}
          data-wordmark-letter=""
          className="inline-block origin-bottom-left will-change-transform"
        >
          {letter === " " ? " " : letter}
        </span>
      ))}
    </div>
  );
}
