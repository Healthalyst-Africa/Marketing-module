import type { ReactNode } from "react";
import { MarketingContainer } from "@okrenahealth/ui/components/marketing-section";

/**
 * The site footer: brand, description and an optional sign-up on the left,
 * link groups on the right, a centred copyright line, and an optional large
 * wordmark that runs off the bottom edge.
 */
export function MarketingFooter({
  brand,
  description,
  signup,
  groups,
  copyright,
  wordmark,
}: {
  brand: ReactNode;
  description: string;
  /** A short form under the description, such as a newsletter sign-up. */
  signup?: ReactNode;
  groups: readonly { heading: string; links: ReactNode }[];
  copyright: string;
  /** Decorative: hidden from assistive technology, which has the brand. */
  wordmark?: string;
}) {
  return (
    <footer className="overflow-hidden bg-secondary/60 pt-14 text-primary md:pt-20">
      <MarketingContainer>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="max-w-md">
            {brand}
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>
            {signup && <div className="mt-8">{signup}</div>}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {groups.map((group) => (
              <nav key={group.heading} aria-label={`Footer ${group.heading}`}>
                <h2 className="mb-3 text-sm font-medium text-muted-foreground">
                  {group.heading}
                </h2>
                <div className="flex flex-col items-start [&_a]:inline-flex [&_a]:min-h-10 [&_a]:items-center [&_a]:rounded-sm [&_a]:text-[15px] [&_a]:text-primary [&_a]:transition-colors hover:[&_a]:text-primary/70 focus-visible:[&_a]:outline focus-visible:[&_a]:outline-2 focus-visible:[&_a]:outline-ring">
                  {group.links}
                </div>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-14 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          {copyright}
        </p>
      </MarketingContainer>
      {wordmark && (
        <div
          aria-hidden="true"
          className="pointer-events-none mt-6 h-[0.62em] select-none overflow-hidden whitespace-nowrap text-center font-serif text-[clamp(3rem,13.5vw,13.5rem)] leading-none tracking-[-0.03em] text-primary/[0.14]"
        >
          {wordmark}
        </div>
      )}
    </footer>
  );
}
