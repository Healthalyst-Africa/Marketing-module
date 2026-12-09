import type { ComponentProps as ComponentProperties, ReactNode } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * A rounded panel in the brand colour, such as the one that frames the
 * product hub. `decoration` sits behind the content and is hidden from
 * assistive technology by its owner. Pass layout classes only.
 */
export function MarketingDarkPanel({
  children,
  decoration,
  className,
  ...properties
}: ComponentProperties<"div"> & { decoration?: ReactNode }) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-panel bg-primary px-5 py-12 text-primary-foreground sm:px-10 md:py-16 lg:px-16 lg:py-20",
        className
      )}
      {...properties}
    >
      {decoration}
      <div className="relative">{children}</div>
    </div>
  );
}
