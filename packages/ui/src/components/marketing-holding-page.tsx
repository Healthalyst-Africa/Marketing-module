import type { ReactElement, ReactNode } from "react";
import { ActionLink } from "@okrenahealth/ui/components/action-link";

/**
 * A full-screen holding page shown in place of the whole site while it is
 * unavailable, such as during maintenance: the brand, an optional short
 * status, a heading, an explanation and up to two ways to reach the team.
 */
export function MarketingHoldingPage({
  brand,
  status,
  heading,
  description,
  action,
  secondaryAction,
}: {
  /** The brand lockup shown above the message. */
  brand: ReactNode;
  /** An optional short label above the heading, such as "Under development". */
  status?: string;
  heading: string;
  description: string;
  /** The main way to reach the team: a link that receives button styling. */
  action?: ReactElement;
  /** A second way to reach the team, shown beside the first. */
  secondaryAction?: ReactElement;
}) {
  return (
    <main
      id="main-content"
      className="flex min-h-dvh flex-col bg-card px-5 py-10 text-card-foreground md:px-10 md:py-14"
    >
      <div className="mx-auto flex w-full max-w-[1280px] justify-center">
        {brand}
      </div>
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center py-16 text-center md:py-24">
        {status && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {status}
          </p>
        )}
        <h1 className="max-w-[18ch] text-balance font-serif text-[40px] font-normal leading-[1.1] tracking-[-0.01em] text-primary md:text-[64px]">
          {heading}
        </h1>
        <p className="mt-5 max-w-[56ch] text-base font-normal leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
        {action && (
          <div className="mt-10 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <ActionLink
              variant="default"
              size="extraLarge"
              shape="pill"
              className="h-auto min-h-12 whitespace-normal"
            >
              {action}
            </ActionLink>
            {secondaryAction && (
              <ActionLink
                variant="outline"
                size="extraLarge"
                shape="pill"
                className="h-auto min-h-12 whitespace-normal"
              >
                {secondaryAction}
              </ActionLink>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
