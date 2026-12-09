/**
 * The photograph on each product's card, keyed by product name, exported
 * from the Figma design. Images are cropped to fit the card, so the subject
 * sits near the centre. They set the scene, so their alternative text is
 * empty: the card's heading names the product.
 */
export const PRODUCT_PHOTOGRAPHS_BY_NAME: Readonly<Record<string, string>> = {
  HealthSchedule: "/images/products/healthschedule.webp",
  LabConnect: "/images/products/labconnect.webp",
  PharmaDesk: "/images/products/pharmadesk.webp",
  DentaFlow: "/images/products/dentalflow.webp",
  ImagingHub: "/images/products/imaginghub.webp",
  MedSupply: "/images/products/medsupply.webp",
  OkrenaWallet: "/images/products/okrenawallet.webp",
  "My Okrena": "/images/products/my-okrena.webp",
};
