"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MarketingNavigation } from "@okrenahealth/ui/components/marketing-navigation";
import { LogoLink } from "~/components/ui/okrena-health-brand";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";
import { PRODUCTS } from "~/shared/products/config/products";
import {
  BRAND_HEADER_ROUTES,
  NAVIGATION_LINKS,
  SOLUTIONS_MENU_CONTENT,
  WAITLIST_ACTION,
} from "~/features/site-navigation/config/site-navigation";
import { INSTITUTIONS } from "~/shared/products/config/institutions";
import {
  COMPANY_PHONE_DESTINATION,
  COMPANY_PHONE_LOCAL_NUMBER,
} from "~/config/company-phone";
import { SITE_ROUTES } from "~/config/routes";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";
import { SOLUTION_GROUPS } from "~/shared/products/config/solution-groups";
import { useProducts } from "~/shared/products/store/products-provider";

export default function SiteHeader() {
  const currentPath = usePathname();
  const { selectProduct } = useProducts();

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
            const productIndex = PRODUCTS.findIndex(
              (product) => product.name === productName
            );

            if (!institution) {
              return [];
            }

            return [
              {
                title: institution.name,
                description: `${institution.product} for ${institution.description}`,
                illustration:
                  PRODUCT_ILLUSTRATIONS_BY_NAME[institution.product],
                link: (
                  <Link
                    href={`${SITE_ROUTES.home}#products`}
                    onClick={(clickEvent) => {
                      selectProduct(Math.max(productIndex, 0));
                      scrollToSamePageSection(
                        clickEvent,
                        `${SITE_ROUTES.home}#products`,
                        currentPath
                      );
                    }}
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
          className="font-numeric text-[1.25rem] font-medium leading-normal tracking-normal text-primary tabular-nums"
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
