import type { ComponentProps as ComponentProperties, ReactNode } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

export interface MarketingSectionContent {
  heading: ReactNode;
  paragraphs: readonly string[];
}

export function MarketingContainer({
  className,
  ...properties
}: ComponentProperties<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1280px] px-5 md:px-10", className)}
      {...properties}
    />
  );
}

export function MarketingSection({
  className,
  ...properties
}: ComponentProperties<"section">) {
  return (
    <section
      className={cn("scroll-mt-28 py-16 md:py-24", className)}
      {...properties}
    />
  );
}
