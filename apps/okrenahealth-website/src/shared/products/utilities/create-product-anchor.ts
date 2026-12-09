/**
 * The identifier of a product's card in the homepage's product stack, such as
 * `product-my-okrena`, so links can open the card itself rather than the top
 * of the section.
 */
export function createProductAnchor(productName: string): string {
  return `product-${productName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}
