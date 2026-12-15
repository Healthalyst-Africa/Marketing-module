import { MarketingHubDiagram } from "@okrenahealth/ui/components/marketing-hub-diagram";
import { OkrenaHealthMark } from "~/components/ui/okrena-health-brand";
import { HOMEPAGE_ECOSYSTEM_CONTENT } from "~/features/homepage/config/homepage-content";
import { ProductCardLink } from "~/shared/products/components/product-card-link";
import { PRODUCT_ICONS_BY_NAME } from "~/shared/products/config/product-icons";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";
import { PRODUCTS } from "~/shared/products/config/products";

/**
 * Every product as a round illustration disc joined to the logo, four a
 * side, for use on the brand colour. Each disc opens its product. On a
 * product's own page, `highlightedProductName` singles that product out.
 */
export function ProductHubDiagram({
  highlightedProductName,
  nodeStyle = "disc",
  className,
}: {
  highlightedProductName?: string;
  /** `beside` sets each title to the right of its disc, as on the About page. */
  nodeStyle?: "disc" | "beside";
  className?: string;
}) {
  return (
    <MarketingHubDiagram
      tone="brand"
      nodeStyle={nodeStyle}
      className={className}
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
  );
}
