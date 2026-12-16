import type { ReactNode } from "react";
import {
  ActionLink,
  type ActionLinkElement,
} from "@okrenahealth/ui/components/action-link";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { MintBandLight } from "./marketing-closing-band/mint-band-light";

/**
 * The closing band of a page: a card with the next step, a main action and
 * an optional second one. The `brand` tone is a brand-colour card with an
 * optional photograph on the right (above the text on phones), and
 * `decoration` behind the text. The `mint` tone is a centred mint card with
 * soft diagonal light that slides in and drifts slowly, for a single action.
 */
export function MarketingClosingBand({
  identifier,
  heading,
  description,
  action,
  secondaryAction,
  photograph,
  decoration,
  tone = "brand",
  revealContent = false,
}: {
  identifier?: string;
  heading: ReactNode;
  description: string;
  action: ActionLinkElement;
  secondaryAction?: ActionLinkElement;
  /** A photograph that fills its frame; brand tone only. */
  photograph?: ReactNode;
  decoration?: ReactNode;
  tone?: "brand" | "mint";
  /**
   * Fades and lifts the heading, text and actions in as the band scrolls into
   * view, leaving the card and its light still. Off under reduced motion.
   */
  revealContent?: boolean;
}) {
  const RevealGroup = ({ children }: { children: ReactNode }) =>
    revealContent ? (
      <MarketingReveal>{children}</MarketingReveal>
    ) : (
      <>{children}</>
    );
  if (tone === "mint") {
    return (
      <MarketingSection id={identifier} className="bg-card py-12 md:py-20">
        <MarketingContainer>
          <div className="relative isolate overflow-hidden rounded-2xl bg-mint-band px-6 py-14 text-center text-primary sm:px-10 md:py-20">
            <MintBandLight />
            {decoration}
            <RevealGroup>
              <h2 className="mx-auto max-w-[22ch] text-balance text-section font-bold">
                {heading}
              </h2>
              <p className="mx-auto mt-4 max-w-[52ch] text-pretty text-body text-primary/80">
                {description}
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <ActionLink
                  variant="default"
                  size="extraLarge"
                  shape="pill"
                  className="h-auto min-h-12 whitespace-normal sm:min-w-[12rem]"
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
            </RevealGroup>
          </div>
        </MarketingContainer>
      </MarketingSection>
    );
  }

  return (
    <MarketingSection id={identifier} className="bg-card py-12 md:py-20">
      <MarketingContainer>
        <div className="relative isolate grid overflow-hidden rounded-2xl bg-primary text-primary-foreground lg:grid-cols-12">
          {decoration}
          {photograph && (
            <div className="relative min-h-[240px] sm:min-h-[320px] lg:order-last lg:col-span-5 lg:min-h-full">
              {photograph}
            </div>
          )}
          <div className="relative flex flex-col justify-center p-6 sm:p-8 md:p-12 lg:col-span-7 lg:py-16">
            <RevealGroup>
              <h2 className="max-w-[22ch] text-balance text-section font-bold">
                {heading}
              </h2>
              <p className="mt-3 max-w-[56ch] text-body font-normal text-primary-foreground/85">
                {description}
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <ActionLink
                  variant="inverse"
                  size="extraLarge"
                  shape="pill"
                  className="h-auto min-h-12 whitespace-normal"
                >
                  {action}
                </ActionLink>
                {secondaryAction && (
                  <ActionLink
                    variant="inverseOutline"
                    size="extraLarge"
                    shape="pill"
                    className="h-auto min-h-12 whitespace-normal"
                  >
                    {secondaryAction}
                  </ActionLink>
                )}
              </div>
            </RevealGroup>
          </div>
        </div>
      </MarketingContainer>
    </MarketingSection>
  );
}
