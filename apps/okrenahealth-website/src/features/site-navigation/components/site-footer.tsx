"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MarketingFooter } from "@okrenahealth/ui/components/marketing-footer";
import { MarketingNewsletterForm } from "@okrenahealth/ui/components/marketing-newsletter-form";
import { cn } from "@okrenahealth/ui/lib/utilities";
import { OkrenaHealthLogo } from "~/components/ui/okrena-health-brand";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_CONTENT,
  FOOTER_LEGAL_LINKS,
  FOOTER_SOCIAL_LINKS,
} from "~/features/site-navigation/config/site-navigation";
import { PRODUCTS } from "~/shared/products/config/products";
import { createProductDestination } from "~/shared/products/utilities/create-product-destination";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";
import type { SiteLink } from "~/features/site-navigation/types/site-navigation";

/** Newsletter sign-ups are waitlist entries that only want updates. */
const WAITLIST_ENDPOINT = "/api/waitlist";
const NEWSLETTER_VALUES = { source: "footer-newsletter" } as const;

function renderSiteLink(siteLink: SiteLink) {
  // An entry without a published page is shown disabled: greyed out, not a
  // link, with a not-allowed cursor, and announced as unavailable.
  if (!siteLink.destination) {
    return (
      <span
        key={siteLink.label}
        role="link"
        aria-disabled="true"
        className="inline-flex min-h-10 cursor-not-allowed items-center text-[15px] text-muted-foreground/60"
      >
        {siteLink.label}
      </span>
    );
  }

  return (
    <Link key={siteLink.label} href={siteLink.destination}>
      {siteLink.label}
    </Link>
  );
}

export default function SiteFooter() {
  const currentPath = usePathname();
  const currentYear = new Date().getFullYear();
  return (
    <MarketingFooter
      brand={<OkrenaHealthLogo size="large" />}
      description={FOOTER_CONTENT.description}
      signup={
        <MarketingNewsletterForm
          {...FOOTER_CONTENT.newsletter}
          endpoint={WAITLIST_ENDPOINT}
          extraValues={NEWSLETTER_VALUES}
        />
      }
      socialLinks={
        <section className="mt-7" aria-labelledby="footer-social-heading">
          <h2
            id="footer-social-heading"
            className="mb-3 text-sm font-medium text-muted-foreground"
          >
            Follow us
          </h2>
          <ul className="flex flex-wrap gap-3">
            {FOOTER_SOCIAL_LINKS.map((socialLink) =>
              socialLink.destination ? (
                <li key={socialLink.label}>
                  <a
                    href={socialLink.destination}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Okrena Health on ${socialLink.label}`}
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      socialLink.brandHoverClassName
                    )}
                  >
                    <socialLink.iconComponent
                      aria-hidden="true"
                      className="size-5"
                    />
                    <span className="sr-only">
                      Okrena Health on {socialLink.label} (opens in a new tab)
                    </span>
                  </a>
                </li>
              ) : (
                <li
                  key={socialLink.label}
                  title={`${socialLink.label} link coming soon`}
                  className="flex size-10 cursor-not-allowed items-center justify-center rounded-full border border-border text-muted-foreground/60"
                >
                  <socialLink.iconComponent
                    aria-hidden="true"
                    className="size-5"
                  />
                  <span className="sr-only">
                    {socialLink.label} link coming soon
                  </span>
                </li>
              )
            )}
          </ul>
        </section>
      }
      copyright={`© ${currentYear} ${FOOTER_CONTENT.copyrightHolder} — All rights reserved.`}
      wordmark={FOOTER_CONTENT.wordmark}
      groups={[
        {
          heading: "Product",
          links: PRODUCTS.map((product) => (
            <Link
              key={product.name}
              href={createProductDestination(product.name)}
              onClick={(clickEvent) =>
                scrollToSamePageSection(
                  clickEvent,
                  createProductDestination(product.name),
                  currentPath
                )
              }
            >
              {product.name}
            </Link>
          )),
        },
        {
          heading: "Company",
          links: FOOTER_COMPANY_LINKS.map(renderSiteLink),
        },
        {
          heading: "Legal",
          links: FOOTER_LEGAL_LINKS.map(renderSiteLink),
        },
      ]}
    />
  );
}
