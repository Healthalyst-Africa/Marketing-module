import { PRODUCTS } from "~/shared/products/config/products";
import type {
  WaitlistField,
  WaitlistFieldGroup,
} from "~/features/waitlist/types/waitlist-signup";

/** Organisation types, in the order the select lists them. */
export const WAITLIST_ORGANIZATION_TYPES = [
  "Hospital or clinic",
  "Primary health centre",
  "Laboratory",
  "Pharmacy",
  "Dental practice",
  "Imaging centre",
  "Medical supplier",
  "Healthcare network",
  "Other",
] as const;

/**
 * The products to tick, in Figma's order, read across three columns. My
 * Okrena, the patient app, is left out at the owner's request.
 */
export const WAITLIST_PRODUCT_ORDER = [
  "HealthSchedule",
  "DentaFlow",
  "PharmaDesk",
  "LabConnect",
  "ImagingHub",
  "MedSupply",
  "OkrenaWallet",
] as const satisfies readonly (typeof PRODUCTS)[number]["name"][];

/** A product that can be ticked on the waitlist form. */
export type WaitlistProductName = (typeof WAITLIST_PRODUCT_ORDER)[number];

const PHONE_NUMBER_MESSAGE =
  "Enter a phone number of 7 to 20 digits, such as +234 803 000 0000.";

/**
 * Formats the browser checks before sending, written as HTML `pattern`
 * values. They mirror `waitlist-validation.ts`, which stays the authority.
 */
const WAITLIST_FIELD_PATTERNS = {
  /** Letters in any script, spaces, hyphens, apostrophes and full stops. */
  fullName: "[\\p{L}\\p{M}' .\\-]+",
  /** Something before and after the @, and a domain ending of two or more letters. */
  email: "[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}",
  /** Digits and spaces, with an optional leading +. */
  phoneNumber: "\\+?[0-9 ]+",
} as const;

/** The shortest and longest accepted value of each text field, enforced on the server. */
export const WAITLIST_FIELD_LIMITS = {
  fullName: { minimum: 2, maximum: 120 },
  email: { minimum: 3, maximum: 254 },
  organizationName: { minimum: 2, maximum: 160 },
  phoneNumber: { minimum: 7, maximum: 20 },
} as const;

/**
 * The waitlist form's fields, in Figma's order and pairs: name beside
 * email, the organisation's name across, its type beside the phone number.
 */
export const WAITLIST_FIELDS: readonly WaitlistField[] = [
  {
    name: "fullName",
    width: "half",
    kind: "text",
    label: "Full name",
    autoComplete: "name",
    placeholder: "Enter full name",
    required: true,
    requiredMessage: "Enter your full name.",
    minLength: WAITLIST_FIELD_LIMITS.fullName.minimum,
    maxLength: WAITLIST_FIELD_LIMITS.fullName.maximum,
    lengthMessage: `Your name must be between ${WAITLIST_FIELD_LIMITS.fullName.minimum} and ${WAITLIST_FIELD_LIMITS.fullName.maximum} characters.`,
    pattern: WAITLIST_FIELD_PATTERNS.fullName,
    formatMessage: "Use letters, spaces, hyphens and apostrophes only.",
  },
  {
    name: "email",
    width: "half",
    kind: "email",
    label: "Email address",
    autoComplete: "email",
    placeholder: "name@example.com",
    required: true,
    requiredMessage: "Enter your email address.",
    formatMessage: "Enter an email address like name@example.com.",
    maxLength: WAITLIST_FIELD_LIMITS.email.maximum,
    pattern: WAITLIST_FIELD_PATTERNS.email,
  },
  {
    name: "organizationName",
    kind: "text",
    label: "Organisation name",
    autoComplete: "organization",
    placeholder: "Enter organisation name",
    required: true,
    requiredMessage: "Enter your organisation's name.",
    minLength: WAITLIST_FIELD_LIMITS.organizationName.minimum,
    maxLength: WAITLIST_FIELD_LIMITS.organizationName.maximum,
    lengthMessage: `Your organisation's name must be between ${WAITLIST_FIELD_LIMITS.organizationName.minimum} and ${WAITLIST_FIELD_LIMITS.organizationName.maximum} characters.`,
  },
  {
    name: "organizationType",
    width: "half",
    kind: "select",
    label: "Organisation type",
    placeholder: "Select organisation type",
    required: true,
    requiredMessage: "Choose your organisation type.",
    options: WAITLIST_ORGANIZATION_TYPES,
  },
  {
    name: "phoneNumber",
    width: "half",
    kind: "tel",
    label: "Phone number",
    autoComplete: "tel",
    placeholder: "Enter phone number",
    minLength: WAITLIST_FIELD_LIMITS.phoneNumber.minimum,
    maxLength: WAITLIST_FIELD_LIMITS.phoneNumber.maximum,
    lengthMessage: PHONE_NUMBER_MESSAGE,
    pattern: WAITLIST_FIELD_PATTERNS.phoneNumber,
    formatMessage: PHONE_NUMBER_MESSAGE,
  },
  {
    name: "productsOfInterest",
    kind: "checkboxGroup",
    label: "Which of our products are you interested in?",
    columns: 3,
    options: WAITLIST_PRODUCT_ORDER.map((productName) => ({
      value: productName,
      label: productName,
    })),
  },
  {
    name: "wantsProductUpdates",
    kind: "checkbox",
    label:
      "I agree to receive product updates and communications from Okrena Health.",
  },
];

/** One unlabelled group: the form's panel heading names it. */
export const WAITLIST_FIELD_GROUPS: readonly WaitlistFieldGroup[] = [
  { fields: WAITLIST_FIELDS },
];
