"use client";

import { useRef } from "react";
import { FULL_MOTION_QUERY, gsap, useGSAP } from "@okrenahealth/ui/lib/motion";

/**
 * The two broad bands of light crossing the mint closing card, and their
 * motion. When the card first scrolls into view the bands slide in from
 * opposite sides and a soft sheen sweeps across once; after that the bands
 * drift slowly back and forth, out of step, so the light seems to move.
 * Only transforms and opacity are animated, so nothing is repainted. Under
 * reduced motion the bands are still and the sheen never shows.
 */
export function MintBandLight() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add(FULL_MOTION_QUERY, () => {
        gsap.set("[data-mint-sheen]", { skewX: -20 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: container.current,
              start: "top 80%",
              once: true,
            },
          })
          .from("[data-mint-band='bright']", {
            xPercent: -30,
            autoAlpha: 0,
            duration: 1.4,
            ease: "power3.out",
          })
          .from(
            "[data-mint-band='soft']",
            {
              xPercent: 30,
              autoAlpha: 0,
              duration: 1.4,
              ease: "power3.out",
            },
            0.15
          )
          .fromTo(
            "[data-mint-sheen]",
            { xPercent: -150, autoAlpha: 1 },
            {
              xPercent: 450,
              duration: 1.6,
              immediateRender: false,
              ease: "power2.inOut",
            },
            0.5
          )
          .set("[data-mint-sheen]", { autoAlpha: 0 })
          .add(() => {
            gsap.to("[data-mint-band='bright']", {
              xPercent: 4,
              duration: 9,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
            gsap.to("[data-mint-band='soft']", {
              xPercent: -5,
              duration: 11,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          }, 1.2);
      });

      return () => motion.revert();
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      {/* Wider than the card, so a drifting band never leaves a gap. */}
      <div
        data-mint-band="bright"
        className="absolute inset-y-0 -left-[10%] w-[120%] bg-[linear-gradient(160deg,rgb(255_255_255/0.35)_0%,rgb(255_255_255/0.35)_22%,transparent_22%)] will-change-transform"
      />
      <div
        data-mint-band="soft"
        className="absolute inset-y-0 -left-[10%] w-[120%] bg-[linear-gradient(160deg,transparent_48%,rgb(255_255_255/0.16)_48%,rgb(255_255_255/0.16)_70%,transparent_70%)] will-change-transform"
      />
      <div
        data-mint-sheen=""
        className="invisible absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
    </div>
  );
}
