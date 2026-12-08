import type { ReactNode } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * One tile of the grid. `column` and `row` are CSS grid lines, such as
 * `"1 / 8"`. The window inside sits in from the tile's top and left; with
 * `bleed` `"right"` it runs off the right edge too, cropped by the tile, and
 * with `"bottom"` it keeps an inset on the right. Either way it runs off the
 * bottom.
 */
export interface MarketingBentoTile {
  column: string;
  row: string;
  /** A short name for the part of the product the tile shows. */
  label?: string;
  /** The tile's background, such as a brand tint. */
  toneClassName?: string;
  bleed?: "right" | "bottom";
  /**
   * The window's contents: a picture wider than the window to crop it, or a
   * composition that fills it, such as `MarketingFormReplay`.
   */
  content: ReactNode;
}

/**
 * Product screens in a bento grid: tiles of different sizes on a twelve
 * column grid, each a soft tinted panel with an optional label and a window
 * onto the product that runs off its edge. Sizes, gaps and corners scale with
 * the grid's width, which keeps `aspectRatio` (width over height). The grid
 * is read as one image, described by `label`.
 */
export function MarketingBentoScreens({
  tiles,
  aspectRatio,
  rowCount,
  label,
  className,
}: {
  tiles: readonly MarketingBentoTile[];
  aspectRatio: number;
  rowCount: number;
  /** Describes what the tiles show, read as one image. */
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("w-full [container-type:inline-size]", className)}
    >
      <div
        className="grid size-full gap-[1.35cqw]"
        style={{
          aspectRatio,
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gridTemplateRows: `repeat(${rowCount}, minmax(0, 1fr))`,
        }}
      >
        {tiles.map((tile, tileIndex) => (
          <div
            key={tileIndex}
            className="relative overflow-hidden rounded-[1.8cqw] bg-white shadow-[0_1px_2px_rgb(6_38_32/0.05),0_18px_40px_-18px_rgb(6_38_32/0.35)] ring-1 ring-black/[0.04]"
            style={{ gridColumn: tile.column, gridRow: tile.row }}
          >
            {/* The tint lies over white, so a translucent tone stays light
                on any background. */}
            {tile.toneClassName && (
              <div className={cn("absolute inset-0", tile.toneClassName)} />
            )}
            {tile.label && (
              <p className="absolute left-[1.9cqw] top-[1.45cqw] flex items-center gap-[0.6cqw] text-[1.05cqw] font-semibold leading-none text-foreground/75">
                <span className="size-[0.6cqw] rounded-full bg-current opacity-60" />
                {tile.label}
              </p>
            )}
            <div
              className={cn(
                "absolute bottom-0 left-[1.9cqw] top-[4.2cqw] overflow-hidden bg-white shadow-[0_1px_2px_rgb(6_38_32/0.06),0_10px_28px_-14px_rgb(6_38_32/0.3)] ring-1 ring-black/[0.05]",
                tile.bleed === "bottom"
                  ? "right-[1.9cqw] rounded-t-[1.1cqw]"
                  : "right-0 rounded-tl-[1.1cqw]"
              )}
            >
              {tile.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
