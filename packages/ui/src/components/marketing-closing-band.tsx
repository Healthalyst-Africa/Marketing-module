import type { ReactElement, ReactNode } from "react";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";

/**
 * The closing band of a page: a card with the next step, a main action and
 * an optional second one. The `brand` tone is a brand-colour card with an
 * optional photograph on the right (above the text on phones), and
 * `decoration` behind the text. The `mint` tone is a centred mint card with
 * soft diagonal light, for a single action.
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
}: {
  identifier?: string;
  heading: ReactNode;
  description: string;
  action: ReactElement;
  secondaryAction?: ReactElement;
  /** A photograph that fills its frame; brand tone only. */
  photograph?: ReactNode;
  decoration?: ReactNode;
  tone?: "brand" | "mint";
}) {
  if (tone === "mint") {
    return (
      <MarketingSection id={identifier} className="bg-card py-12 md:py-20">
        <MarketingContainer>
          <div className="relative isolate overflow-hidden rounded-2xl bg-mint-band px-6 py-14 text-center text-primary sm:px-10 md:py-20">
            {/* Two broad bands of light crossing the card. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,rgb(255_255_255/0.35)_0%,rgb(255_255_255/0.35)_22%,transparent_22%,transparent_48%,rgb(255_255_255/0.16)_48%,rgb(255_255_255/0.16)_70%,transparent_70%)]"
            />
            {decoration}
            <h2 className="mx-auto max-w-[22ch] text-balance font-serif text-[28px] font-normal leading-[1.15] tracking-[-0.01em] md:text-[44px]">
              {heading}
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-pretty text-base leading-relaxed text-primary/80 md:text-[17px]">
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
            <h2 className="max-w-[22ch] text-balance text-[28px] font-serif font-normal leading-[1.15] tracking-[-0.01em] md:text-[40px]">
              {heading}
            </h2>
            <p className="mt-3 max-w-[56ch] text-base font-normal leading-relaxed text-primary-foreground/85 md:text-[17px]">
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
          </div>
        </div>
      </MarketingContainer>
    </MarketingSection>
  );
}
