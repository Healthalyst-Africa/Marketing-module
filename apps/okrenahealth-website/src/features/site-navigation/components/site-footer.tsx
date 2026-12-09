"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MarketingFooter } from "@okrenahealth/ui/components/marketing-footer";
import { MarketingNewsletterForm } from "@okrenahealth/ui/components/marketing-newsletter-form";
import { OkrenaHealthLogo } from "~/components/ui/okrena-health-brand";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_CONTENT,
  FOOTER_LEGAL_LINKS,
} from "~/features/site-navigation/config/site-navigation";
import { SITE_ROUTES } from "~/config/routes";
import { PRODUCTS } from "~/shared/products/config/products";
import { createProductAnchor } from "~/shared/products/utilities/create-product-anchor";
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
      copyright={`© ${currentYear} ${FOOTER_CONTENT.copyrightHolder} — All rights reserved.`}
      wordmark={FOOTER_CONTENT.wordmark}
      groups={[
        {
          heading: "Product",
          links: PRODUCTS.map((product) => (
            <Link
              key={product.name}
              href={`${SITE_ROUTES.home}#${createProductAnchor(product.name)}`}
              onClick={(clickEvent) =>
                scrollToSamePageSection(
                  clickEvent,
                  `${SITE_ROUTES.home}#${createProductAnchor(product.name)}`,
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
