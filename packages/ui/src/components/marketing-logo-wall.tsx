import type { ReactNode } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One organisation shown on the wall, with its agreement. */
export interface MarketingLogoWallEntry {
  name: string;
  /** The logo image, with alternative text naming the organisation. */
  logo: ReactNode;
}

/**
 * A wall of organisations' logos: two columns on phones, three on tablets,
 * five from laptops, each logo centred in its cell at most 48 px tall. It
 * renders nothing when the list is empty, so a page shows the wall only once
 * organisations have agreed to appear. Pass layout classes only.
 */
export function MarketingLogoWall({
  entries,
  label,
  className,
}: {
  entries: readonly MarketingLogoWallEntry[];
  /** Names the list for assistive technology, such as "Organisations we work with". */
  label: string;
  className?: string;
}) {
  if (entries.length === 0) {
    return null;
  }
  return (
    <ul
      aria-label={label}
      className={cn(
        "grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5",
        className
      )}
    >
      {entries.map((entry) => (
        <li
          key={entry.name}
          className="flex h-16 items-center justify-center [&_img]:max-h-12 [&_img]:w-auto [&_img]:object-contain"
        >
          {entry.logo}
        </li>
      ))}
    </ul>
  );
}
