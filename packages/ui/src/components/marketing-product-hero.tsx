import type { ReactNode } from "react";
import { MarketingContainer } from "@okrenahealth/ui/components/marketing-section";

/**
 * The opening of a product's own page, as in the Figma design: a photograph
 * under a brand-colour wash, the trail back to the homepage, the page's one
 * `h1`, a lede, the actions, a line about who the product is for, and a
 * picture of the product beside them (below them on phones).
 *
 * `background` fills the section, normally a Next.js `Image` with `fill` and
 * `object-cover`; it is decorative and hidden from assistive technology. The
 * wash is darker behind the text so the white type stays readable on any
 * part of the photograph.
 */
export function MarketingProductHero({
  identifier,
  breadcrumb,
  heading,
  lede,
  actions,
  note,
  media,
  background,
}: {
  identifier: string;
  breadcrumb: ReactNode;
  heading: ReactNode;
  lede: ReactNode;
  actions?: ReactNode;
  /** One line under the actions, such as who the product is designed for. */
  note?: ReactNode;
  media?: ReactNode;
  background: ReactNode;
}) {
  const headingIdentifier = `${identifier}-heading`;

  return (
    <section
      id={identifier}
      aria-labelledby={headingIdentifier}
      className="relative isolate overflow-hidden bg-primary text-primary-foreground"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {background}
        <div className="absolute inset-0 bg-primary/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
      </div>
      <MarketingContainer className="grid max-w-[1320px] gap-10 py-12 md:py-16 lg:gap-12 lg:py-[100px]">
        {breadcrumb}
        <div className="grid items-center gap-12 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-x-10">
          <div className="grid content-center gap-6">
            <h1 id={headingIdentifier} className="text-headline font-bold">
              {heading}
            </h1>
            <div className="max-w-[56ch] text-body text-primary-foreground/90">
              {lede}
            </div>
            {actions && (
              <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                {actions}
              </div>
            )}
            {note && (
              <div className="mt-2 border-t border-primary-foreground/30 pt-4 text-small text-primary-foreground/90">
                {note}
              </div>
            )}
          </div>
          {media && (
            <div className="w-full max-w-[44rem] lg:justify-self-end">
              {media}
            </div>
          )}
        </div>
      </MarketingContainer>
    </section>
  );
}
