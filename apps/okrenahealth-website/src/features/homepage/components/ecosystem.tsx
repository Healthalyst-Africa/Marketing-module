import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { MarketingHubDiagram } from "@okrenahealth/ui/components/marketing-hub-diagram";
import { AfricaDotsIllustration } from "@okrenahealth/ui/illustrations/africa-dots-illustration";
import { BrandGlowIllustration } from "@okrenahealth/ui/illustrations/brand-glow-illustration";
import { ContourPatternIllustration } from "@okrenahealth/ui/illustrations/contour-pattern-illustration";
import { OkrenaHealthMark } from "~/components/ui/okrena-health-brand";
import { HOMEPAGE_ECOSYSTEM_CONTENT } from "~/features/homepage/config/homepage-content";
import { PRODUCT_ICONS_BY_NAME } from "~/shared/products/config/product-icons";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";
import { PRODUCTS } from "~/shared/products/config/products";
import { ProductCardLink } from "~/shared/products/components/product-card-link";

/**
 * "Eight Solutions, One System.": every product, as its round illustration
 * disc, joined to the logo in the hub diagram, four a side, with its
 * travelling signal, on the dark brand
 * panel with its glow, contour lines and a very faint map of Africa.
 */
export default function Ecosystem({
  highlightedProductName,
}: {
  /** On a product's own page: the product to single out in the diagram. */
  highlightedProductName?: string;
}) {
  return (
    <MarketingContentSection
      identifier={HOMEPAGE_ECOSYSTEM_CONTENT.identifier}
      tone="brand"
      alignment="center"
      decoration={
        <>
          <BrandGlowIllustration />
          <ContourPatternIllustration className="text-primary-foreground/40" />
          <AfricaDotsIllustration className="absolute left-1/2 top-[62%] size-[min(940px,130vw)] -translate-x-1/2 -translate-y-1/2 text-primary-foreground/[0.03]" />
        </>
      }
      heading={HOMEPAGE_ECOSYSTEM_CONTENT.heading}
      introduction={<p>{HOMEPAGE_ECOSYSTEM_CONTENT.introduction}</p>}
    >
      <MarketingHubDiagram
        tone="brand"
        nodeStyle="disc"
        highlightedTitle={highlightedProductName}
        hub={<OkrenaHealthMark colour="white" />}
        listLabel={HOMEPAGE_ECOSYSTEM_CONTENT.listLabel}
        nodes={HOMEPAGE_ECOSYSTEM_CONTENT.productOrder.map((productName) => {
          const product = PRODUCTS.find(
            (candidate) => candidate.name === productName
          );
          return {
            title: productName,
            detail: product?.tagline ?? "",
            icon: PRODUCT_ICONS_BY_NAME[productName],
            illustration: PRODUCT_ILLUSTRATIONS_BY_NAME[productName],
            accessibleSuffix: ": see the product",
            link: <ProductCardLink productName={productName} />,
          };
        })}
      />
    </MarketingContentSection>
  );
}
