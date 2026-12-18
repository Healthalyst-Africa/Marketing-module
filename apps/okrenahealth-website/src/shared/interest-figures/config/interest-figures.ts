import { CONTACT_REPRESENTATION_OPTIONS } from "~/features/contact-enquiry/config/contact-enquiry-options";
import { WAITLIST_ORGANIZATION_TYPES } from "~/features/waitlist/config/waitlist-fields";

type WaitlistOrganizationType = (typeof WAITLIST_ORGANIZATION_TYPES)[number];
type ContactInstitutionType = (typeof CONTACT_REPRESENTATION_OPTIONS)[number];

/** One headline figure and the organisation types it counts. */
export interface InterestFigureGroup {
  description: string;
  /** Organisation types chosen on the waitlist form. */
  waitlistTypes: readonly WaitlistOrganizationType[];
  /** Institution types chosen on the contact form. */
  contactTypes: readonly ContactInstitutionType[];
}

/** Accessible name of the row of figures. */
export const INTEREST_FIGURES_LABEL =
  "Organisations interested in Okrena Health so far";

/**
 * The figures under the hero and on the About page, in Figma's order. Each
 * counts organisations, by email address, that joined the waitlist or sent
 * a contact enquiry as one of its types. The two forms word their types
 * differently, so each group lists both; the types are checked against the
 * forms' own option lists.
 */
export const INTEREST_FIGURE_GROUPS: readonly InterestFigureGroup[] = [
  {
    description: "Hospitals & clinics interested",
    waitlistTypes: ["Hospital or clinic"],
    contactTypes: ["Hospital or Clinic"],
  },
  {
    description: "Pharmacies interested",
    waitlistTypes: ["Pharmacy"],
    contactTypes: ["Pharmacy"],
  },
  {
    description: "Laboratories and diagnostic centres interested",
    waitlistTypes: ["Laboratory", "Imaging centre"],
    contactTypes: ["Laboratory / Diagnostic Centre", "X-Ray / Imaging Centre"],
  },
  {
    description: "Dental practices interested",
    waitlistTypes: ["Dental practice"],
    contactTypes: ["Dental Practice"],
  },
];

/**
 * PLACEHOLDER figures from Figma, shown at the owner's request (18 Dec 2026)
 * only while no live figure can be shown: before the database is set up or
 * reaches 10 of a type, or when it cannot be read. They are unconfirmed
 * claims; once any live figure reaches 10 the live row replaces them all.
 * Delete this list when the live figures are established.
 */
export const PLACEHOLDER_FIGURES = [
  { value: "120+", description: "Hospitals & clinics on the waitlist" },
  { value: "85+", description: "Pharmacies registered" },
  {
    value: "60+",
    description: "Laboratories and diagnostic centres interested",
  },
  { value: "45+", description: "Dental practices on the waitlist" },
] as const;

/** Accessible name of the row while it shows the placeholders. */
export const PLACEHOLDER_FIGURES_LABEL = "Okrena Health's waitlist so far";

/** A figure below this is left out: a handful reads worse than nothing. */
export const MINIMUM_SHOWN_FIGURE = 10;

/** Figures are rounded down to this step and shown with a "+". */
export const FIGURE_ROUNDING_STEP = 10;

/** How often, in seconds, the pages showing the figures are rebuilt. */
export const INTEREST_FIGURES_REFRESH_IN_SECONDS = 3600;
