"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MarketingNavigation } from "@okrenahealth/ui/components/marketing-navigation";
import { LogoLink } from "~/components/ui/okrena-health-brand";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";
import {
  BRAND_HEADER_ROUTES,
  NAVIGATION_LINKS,
  PATIENT_MENU_ENTRIES,
  SOLUTIONS_MENU_CONTENT,
  WAITLIST_ACTION,
} from "~/features/site-navigation/config/site-navigation";
import {
  COMPANY_PHONE_DESTINATION,
  COMPANY_PHONE_LOCAL_NUMBER,
} from "~/config/company-phone";
import { SITE_ROUTES } from "~/config/routes";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";
import { INSTITUTIONS } from "~/shared/products/config/institutions";
import { SOLUTION_GROUPS } from "~/shared/products/config/solution-groups";
import { createProductDestination } from "~/shared/products/utilities/create-product-destination";

export default function SiteHeader() {
  const currentPath = usePathname();

  return (
    <MarketingNavigation
      brand={<LogoLink />}
      tone={BRAND_HEADER_ROUTES.includes(currentPath) ? "brand" : "default"}
      menu={{
        label: SOLUTIONS_MENU_CONTENT.label,
        heading: SOLUTIONS_MENU_CONTENT.heading,
        groups: SOLUTION_GROUPS.map((group) => ({
          label: group.label,
          items: group.productNames.flatMap((productName) => {
            const institution = INSTITUTIONS.find(
              (candidate) => candidate.product === productName
            );
            const entry = institution
              ? {
                  title: institution.name,
                  description: `${institution.product} for ${institution.description}`,
                }
              : PATIENT_MENU_ENTRIES[productName];

            if (!entry) {
              return [];
            }

            const destination = createProductDestination(productName);

            return [
              {
                title: entry.title,
                description: entry.description,
                illustration: PRODUCT_ILLUSTRATIONS_BY_NAME[productName],
                link: (
                  <Link
                    href={destination}
                    onClick={(clickEvent) =>
                      scrollToSamePageSection(
                        clickEvent,
                        destination,
                        currentPath
                      )
                    }
                  />
                ),
              },
            ];
          }),
        })),
        feature: {
          photograph: (
            <Image
              src={SOLUTIONS_MENU_CONTENT.featurePhotograph}
              alt=""
              fill
              sizes="240px"
              className="object-cover"
            />
          ),
          description: SOLUTIONS_MENU_CONTENT.featureDescription,
          link: (
            <Link href={SITE_ROUTES.contact}>
              {SOLUTIONS_MENU_CONTENT.featureAction}
            </Link>
          ),
        },
      }}
      navigationLinks={NAVIGATION_LINKS.map((navigationLink) => ({
        label: navigationLink.label,
        link: (
          <Link
            href={navigationLink.destination}
            aria-current={
              currentPath === navigationLink.destination ? "page" : undefined
            }
            onClick={(clickEvent) =>
              scrollToSamePageSection(
                clickEvent,
                navigationLink.destination,
                currentPath
              )
            }
          >
            {navigationLink.label}
          </Link>
        ),
      }))}
      phoneLink={
        <a
          href={COMPANY_PHONE_DESTINATION}
          className="text-label tabular-nums text-primary"
        >
          {COMPANY_PHONE_LOCAL_NUMBER}
        </a>
      }
      primaryAction={
        <Link
          href={WAITLIST_ACTION.destination}
          onClick={(clickEvent) =>
            scrollToSamePageSection(
              clickEvent,
              WAITLIST_ACTION.destination,
              currentPath
            )
          }
        >
          {WAITLIST_ACTION.label}
        </Link>
      }
    />
  );
}
