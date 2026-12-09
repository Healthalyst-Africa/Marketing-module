import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { BrandGlowIllustration } from "@okrenahealth/ui/illustrations/brand-glow-illustration";
import { ContourPatternIllustration } from "@okrenahealth/ui/illustrations/contour-pattern-illustration";
import { MarketingSolutionsOrbit } from "@okrenahealth/ui/components/marketing-solutions-orbit";
import { OkrenaHealthMark } from "~/components/ui/okrena-health-brand";
import { HOMEPAGE_ECOSYSTEM_CONTENT } from "~/features/homepage/config/homepage-content";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";
import { ProductCardLink } from "~/shared/products/components/product-card-link";

/** "Eight Solutions, One System.": every product round the logo. */
export default function Ecosystem() {
  return (
    <MarketingContentSection
      identifier={HOMEPAGE_ECOSYSTEM_CONTENT.identifier}
      tone="brand"
      alignment="center"
      decoration={
        <>
          <BrandGlowIllustration />
          <ContourPatternIllustration className="text-primary-foreground/40" />
        </>
      }
      heading={HOMEPAGE_ECOSYSTEM_CONTENT.heading}
      introduction={<p>{HOMEPAGE_ECOSYSTEM_CONTENT.introduction}</p>}
    >
      <MarketingSolutionsOrbit
        hub={<OkrenaHealthMark />}
        label={HOMEPAGE_ECOSYSTEM_CONTENT.listLabel}
        solutions={HOMEPAGE_ECOSYSTEM_CONTENT.productOrder.map(
          (productName) => ({
            title: productName,
            illustration: PRODUCT_ILLUSTRATIONS_BY_NAME[productName],
            link: <ProductCardLink productName={productName} />,
          })
        )}
      />
    </MarketingContentSection>
  );
}
