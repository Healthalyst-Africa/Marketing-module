import Link from "next/link";
import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { MarketingHubDiagram } from "@okrenahealth/ui/components/marketing-hub-diagram";
import { OkrenaHealthLogo } from "~/components/ui/okrena-health-brand";
import { PRODUCT_ICONS_BY_NAME } from "~/shared/products/config/product-icons";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";
import { HOMEPAGE_ECOSYSTEM_CONTENT } from "~/features/homepage/config/homepage-content";
import { PRODUCTS } from "~/shared/products/config/products";
import { createContactDestination } from "~/shared/contact/utilities/create-contact-destination";

/**
 * The current diagram has six fixed positions, so it shows the first six
 * products. Revamp step 9 rebuilds it as Figma's "Eight Solutions, One
 * System" with every product.
 */
const DIAGRAM_PRODUCTS = PRODUCTS.slice(0, 6);

export default function Ecosystem() {
  return (
    <MarketingContentSection
      identifier={HOMEPAGE_ECOSYSTEM_CONTENT.identifier}
      alignment="center"
      heading={HOMEPAGE_ECOSYSTEM_CONTENT.heading}
      introduction={<p>{HOMEPAGE_ECOSYSTEM_CONTENT.introduction}</p>}
    >
      <MarketingHubDiagram
        hub={<OkrenaHealthLogo variant="mark" size="hub" />}
        listLabel={HOMEPAGE_ECOSYSTEM_CONTENT.listLabel}
        nodes={DIAGRAM_PRODUCTS.map((product) => ({
          title: product.name,
          detail: product.tagline,
          icon: PRODUCT_ICONS_BY_NAME[product.name],
          illustration: PRODUCT_ILLUSTRATIONS_BY_NAME[product.name],
          accessibleSuffix: `: enquire about ${product.name}`,
          link: <Link href={createContactDestination(product.name)} />,
        }))}
      />
      <p className="mx-auto mt-10 max-w-[60ch] lg:mt-4 text-center text-base leading-relaxed text-muted-foreground md:text-[17px]">
        {HOMEPAGE_ECOSYSTEM_CONTENT.example}
      </p>
    </MarketingContentSection>
  );
}
