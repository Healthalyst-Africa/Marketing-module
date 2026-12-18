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

/** A figure below this is left out: a handful reads worse than nothing. */
export const MINIMUM_SHOWN_FIGURE = 10;

/** Figures are rounded down to this step and shown with a "+". */
export const FIGURE_ROUNDING_STEP = 10;

/** How often, in seconds, the pages showing the figures are rebuilt. */
export const INTEREST_FIGURES_REFRESH_IN_SECONDS = 3600;
