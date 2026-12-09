/** A single Okrena Health product line. */
export interface Product {
  /** Zero-padded display index, for example `01`. */
  number: string;
  name: string;
  category: string;
  tagline: string;
  headline: string;
  supportingHeadline: string;
  description: string;
  /** Human-readable list of the institution types this product serves. */
  builtFor: string;
  capabilities: string[];
  /** The paragraph on the product's homepage card, worded as in Figma. */
  cardSummary: string;
  /** The card's "Key Features:" list, worded as in Figma: four phrases. */
  keyFeatures: string[];
}

/** An institution type listed in the Contact section. */
export interface Institution {
  name: string;
  product: string;
  description: string;
}
