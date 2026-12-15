"use client";

import { useRef, type ReactNode } from "react";
import { FULL_MOTION_QUERY, gsap, useGSAP } from "@okrenahealth/ui/lib/motion";

/**
 * The shared entrance animation, with GSAP's ScrollTrigger. As the wrapper
 * scrolls into view its content fades and lifts in once: a single block by
 * default, or, with `stagger`, each element marked `data-reveal-item` one
 * after another. The site's other motion uses the same `lib/motion` setup.
 * Nothing moves under reduced motion, and the content is rendered on the
 * server so it is present before scripts run.
 */
export function MarketingReveal({
  children,
  stagger = false,
  className,
}: {
  children: ReactNode;
  /**
   * Cascade the descendants marked `data-reveal-item` in one after another,
   * instead of lifting the whole wrapper in as one block.
   */
  stagger?: boolean;
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = container.current;
      if (!element) return;

      const motion = gsap.matchMedia();
      motion.add(FULL_MOTION_QUERY, () => {
        const scrollTrigger = {
          trigger: element,
          start: "top 85%",
          once: true,
        } as const;

        if (stagger) {
          const items = gsap.utils.toArray<HTMLElement>("[data-reveal-item]");
          if (items.length === 0) return;

          gsap.from(items, {
            autoAlpha: 0,
            y: 16,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.08,
            scrollTrigger,
          });
          return;
        }

        gsap.from(element, {
          autoAlpha: 0,
          y: 16,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger,
        });
      });

      return () => motion.revert();
    },
    { scope: container }
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
