import type { ReactNode } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * One screen in the composition. Positions are percentages of the stage:
 * `left` and `width` of its width, `top` of its height. The screen's height
 * follows from its picture's `aspectRatio` (width over height).
 */
export interface MarketingFloatingScreen {
  /**
   * A picture that fills the screen, such as a Next.js `Image` with `fill`
   * and empty alternative text: `label` describes the whole composition.
   */
  image: ReactNode;
  aspectRatio: number;
  left: number;
  top: number;
  width: number;
  /** Higher layers sit in front; the main screen takes the highest. */
  layer: number;
}

/**
 * Product screens laid out as separate floating cards at different heights,
 * overlapping a little, each with rounded corners and a soft, deep shadow.
 * The stage keeps `aspectRatio` (width over height) and fills its parent's
 * width; every screen scales with it.
 */
export function MarketingFloatingScreens({
  screens,
  aspectRatio,
  label,
  className,
}: {
  screens: readonly MarketingFloatingScreen[];
  aspectRatio: number;
  /** Describes what the screens show, read as one image. */
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative w-full", className)}
      style={{ aspectRatio }}
    >
      {screens.map((screen, screenIndex) => (
        <div
          key={screenIndex}
          className="absolute overflow-hidden rounded-[clamp(0.625rem,1.6vw,1.25rem)] bg-white shadow-[0_2px_6px_rgb(6_38_32/0.12),0_18px_40px_-8px_rgb(6_38_32/0.32),0_40px_80px_-24px_rgb(6_38_32/0.35)] ring-1 ring-black/5 [&>img]:object-cover"
          style={{
            left: `${screen.left}%`,
            top: `${screen.top}%`,
            width: `${screen.width}%`,
            aspectRatio: screen.aspectRatio,
            zIndex: screen.layer,
          }}
        >
          {screen.image}
        </div>
      ))}
    </div>
  );
}
