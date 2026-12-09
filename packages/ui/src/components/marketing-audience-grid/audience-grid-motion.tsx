"use client";

import { useRef, type ReactNode } from "react";
import { FULL_MOTION_QUERY, gsap, useGSAP } from "@okrenahealth/ui/lib/motion";

/**
 * The audience grid's motion, with GSAP. As the grid scrolls into view the
 * icons spring into place one after another. Hovering or focusing a card
 * lifts its icon and gives the line icon inside a small tilt, and moving
 * away settles it back. Nothing moves under reduced motion. The icons are
 * marked `data-audience-icon` and their line icons `data-audience-glyph`.
 */
export function AudienceGridMotion({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const grid = useRef<HTMLUListElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const gridElement = grid.current;
      if (!gridElement || !contextSafe) return;

      const motion = gsap.matchMedia();
      motion.add(FULL_MOTION_QUERY, () => {
        const icons = gsap.utils.toArray<SVGElement>("[data-audience-icon]");
        const glyphs = gsap.utils.toArray<SVGGElement>("[data-audience-glyph]");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: gridElement,
              start: "top 82%",
              once: true,
            },
          })
          .from(icons, {
            autoAlpha: 0,
            scale: 0.55,
            rotation: -10,
            y: 18,
            duration: 0.8,
            ease: "back.out(1.7)",
            stagger: 0.06,
            transformOrigin: "50% 50%",
          })
          .from(
            glyphs,
            {
              scale: 0.4,
              autoAlpha: 0,
              duration: 0.6,
              ease: "back.out(2.2)",
              stagger: 0.06,
              svgOrigin: "38 38",
            },
            0.2
          );

        const removeListeners = gsap.utils
          .toArray<HTMLElement>("[data-audience-card]")
          .map((card) => {
            const icon = card.querySelector("[data-audience-icon]");
            const glyph = card.querySelector("[data-audience-glyph]");
            if (!icon || !glyph) return () => {};

            const hover = gsap
              .timeline({ paused: true })
              .to(
                icon,
                { y: -6, scale: 1.06, duration: 0.35, ease: "power3.out" },
                0
              )
              .to(
                glyph,
                {
                  rotation: -8,
                  scale: 1.12,
                  svgOrigin: "38 38",
                  duration: 0.5,
                  ease: "back.out(3)",
                },
                0
              );

            const lift = contextSafe(() => hover.play());
            const settle = contextSafe(() => hover.reverse());
            card.addEventListener("pointerenter", lift);
            card.addEventListener("pointerleave", settle);
            card.addEventListener("focusin", lift);
            card.addEventListener("focusout", settle);
            return () => {
              card.removeEventListener("pointerenter", lift);
              card.removeEventListener("pointerleave", settle);
              card.removeEventListener("focusin", lift);
              card.removeEventListener("focusout", settle);
            };
          });

        return () =>
          removeListeners.forEach((removeListener) => removeListener());
      });
      return () => motion.revert();
    },
    { scope: grid }
  );

  return (
    <ul ref={grid} className={className}>
      {children}
    </ul>
  );
}
