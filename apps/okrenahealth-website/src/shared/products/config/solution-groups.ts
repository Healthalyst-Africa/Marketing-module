/**
 * All eight products grouped by need, as product names; used by the
 * Solutions menu. Drafted; awaiting approval.
 */
export const SOLUTION_GROUPS = [
  { label: "Care delivery", productNames: ["HealthSchedule", "DentaFlow"] },
  { label: "Diagnostics", productNames: ["LabConnect", "ImagingHub"] },
  { label: "Medicines and supply", productNames: ["PharmaDesk", "MedSupply"] },
  {
    label: "Payments and patients",
    productNames: ["OkrenaWallet", "My Okrena"],
  },
] as const;
