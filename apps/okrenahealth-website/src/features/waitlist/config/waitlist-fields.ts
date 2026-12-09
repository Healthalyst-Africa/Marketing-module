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

/** The products to tick, in Figma's order: two columns, read across. */
const WAITLIST_PRODUCT_ORDER = [
  "HealthSchedule",
  "DentaFlow",
  "PharmaDesk",
  "LabConnect",
  "ImagingHub",
  "MedSupply",
  "OkrenaWallet",
  "My Okrena",
] as const satisfies readonly (typeof PRODUCTS)[number]["name"][];

/** The longest accepted value of each text field, enforced on the server. */
export const WAITLIST_FIELD_LIMITS = {
  fullName: { minimum: 2, maximum: 120 },
  email: { minimum: 3, maximum: 254 },
  organizationName: { minimum: 2, maximum: 160 },
  phoneNumber: { minimum: 7, maximum: 20 },
} as const;

/** The waitlist form's fields, in Figma's order. */
export const WAITLIST_FIELDS: readonly WaitlistField[] = [
  {
    name: "fullName",
    kind: "text",
    label: "Full name",
    autoComplete: "name",
    placeholder: "Enter full name",
    required: true,
    requiredMessage: "Enter your full name.",
    maxLength: WAITLIST_FIELD_LIMITS.fullName.maximum,
  },
  {
    name: "email",
    kind: "email",
    label: "Email address",
    autoComplete: "email",
    placeholder: "name@example.com",
    required: true,
    requiredMessage: "Enter your email address.",
    formatMessage: "Enter an email address like name@example.com.",
    maxLength: WAITLIST_FIELD_LIMITS.email.maximum,
  },
  {
    name: "organizationName",
    kind: "text",
    label: "Organisation name",
    autoComplete: "organization",
    placeholder: "Enter organisation name",
    required: true,
    requiredMessage: "Enter your organisation's name.",
    maxLength: WAITLIST_FIELD_LIMITS.organizationName.maximum,
  },
  {
    name: "phoneNumber",
    kind: "tel",
    label: "Phone number",
    autoComplete: "tel",
    placeholder: "Enter phone number",
    maxLength: WAITLIST_FIELD_LIMITS.phoneNumber.maximum,
  },
  {
    name: "organizationType",
    kind: "select",
    label: "Organisation type",
    placeholder: "Select organisation type",
    required: true,
    requiredMessage: "Choose your organisation type.",
    options: WAITLIST_ORGANIZATION_TYPES,
  },
  {
    name: "productsOfInterest",
    kind: "checkboxGroup",
    label: "Which of our products are you interested in?",
    columns: 2,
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
