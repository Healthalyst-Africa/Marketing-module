import type { ReactNode } from "react";
import { MarketingIconBadge } from "@okrenahealth/ui/components/marketing-icon-badge";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One feature: a ringed icon, a title and a sentence or two. */
export interface MarketingFeature {
  title: string;
  description: string;
  /** An icon from `@okrenahealth/icons`; it sits in the ringed icon badge. */
  icon: ReactNode;
}

/**
 * Features in a grid: one column on phones, two on tablets, three from
 * laptops. Each is a ringed icon (the site's icon style), a title in the item
 * step and its description. Titles are `h3` unless `headingLevel` says
 * otherwise. Pass layout classes only.
 */
export function MarketingFeatureGrid({
  features,
  headingLevel = 3,
  className,
}: {
  features: readonly MarketingFeature[];
  headingLevel?: 3 | 4;
  className?: string;
}) {
  const HeadingElement = headingLevel === 4 ? "h4" : "h3";
  return (
    <ul
      className={cn(
        "grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {features.map((feature) => (
        <li key={feature.title} className="grid content-start gap-4">
          <MarketingIconBadge icon={feature.icon} />
          <div className="grid gap-2">
            <HeadingElement className="text-item-title text-ink">
              {feature.title}
            </HeadingElement>
            <p className="max-w-[40ch] text-body text-muted-foreground">
              {feature.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
