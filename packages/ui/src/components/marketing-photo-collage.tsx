import type { ReactNode } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * Three photographs in one rounded block: two stacked on the left and a
 * taller one on the right. Supply filled responsive images; the frames crop
 * them so the layout does not shift while they load. Pass layout classes only.
 */
export function MarketingPhotoCollage({
  topImage,
  bottomImage,
  tallImage,
  className,
}: {
  topImage: ReactNode;
  bottomImage: ReactNode;
  tallImage: ReactNode;
  className?: string;
}) {
  const frameClassName = "relative overflow-hidden rounded-2xl bg-secondary";

  return (
    <div
      className={cn(
        "grid aspect-[592/448] w-full grid-cols-2 grid-rows-2 gap-3 md:gap-4",
        className
      )}
    >
      <div data-reveal-item className={frameClassName}>
        {topImage}
      </div>
      <div data-reveal-item className={cn(frameClassName, "row-span-2")}>
        {tallImage}
      </div>
      <div data-reveal-item className={frameClassName}>
        {bottomImage}
      </div>
    </div>
  );
}
