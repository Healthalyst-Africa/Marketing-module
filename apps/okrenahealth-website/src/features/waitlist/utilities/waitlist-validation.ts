import {
  WAITLIST_FIELD_LIMITS,
  WAITLIST_FIELDS,
  WAITLIST_ORGANIZATION_TYPES,
} from "~/features/waitlist/config/waitlist-fields";
import type {
  WaitlistFieldName,
  WaitlistSignup,
} from "~/features/waitlist/types/waitlist-signup";
import { PRODUCTS } from "~/shared/products/config/products";

/** Deliberately permissive: the acknowledgement proves the address. */
const EMAIL_ADDRESS_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Letters in any script, spaces, hyphens, apostrophes and full stops. */
const FULL_NAME_PATTERN = /^[\p{L}\p{M}' .-]+$/u;

/** Digits and spaces, with an optional leading `+`, such as +234 803 000 0000. */
const PHONE_NUMBER_PATTERN = /^\+?[0-9 ]+$/;

/** The value a ticked single checkbox submits. */
const TICKED_CHECKBOX_VALUE = "yes";

const PRODUCT_NAMES = new Set(PRODUCTS.map((product) => product.name));

/** Result of checking a submission. */
export type WaitlistValidationResult =
  | { outcome: "accepted"; signup: WaitlistSignup }
  | {
      outcome: "rejected";
      fieldErrors: Partial<Record<WaitlistFieldName, string>>;
    };

const FOOTER_NEWSLETTER_SOURCE = "footer-newsletter";

function validateEmail(email: string): string | undefined {
  if (email === "") {
    return requiredMessage("email");
  }

  if (
    email.length > WAITLIST_FIELD_LIMITS.email.maximum ||
    !EMAIL_ADDRESS_PATTERN.test(email)
  ) {
    return "Enter an email address like name@example.com.";
  }

  return undefined;
}

/**
 * The footer's newsletter field: an email address alone, which asks for
 * product updates by being submitted.
 */
function validateNewsletterSubmission(email: string): WaitlistValidationResult {
  const emailError = validateEmail(email);

  if (emailError) {
    return { outcome: "rejected", fieldErrors: { email: emailError } };
  }

  return {
    outcome: "accepted",
    signup: {
      source: FOOTER_NEWSLETTER_SOURCE,
      fullName: "",
      email,
      organizationName: "",
      organizationType: "",
      phoneNumber: "",
      productsOfInterest: [],
      wantsProductUpdates: true,
    },
  };
}

function requiredMessage(fieldName: WaitlistFieldName): string {
  const field = WAITLIST_FIELDS.find(
    (candidate) => candidate.name === fieldName
  );
  return field?.requiredMessage ?? "This field is required.";
}

/**
 * Validates and normalises a waitlist submission, from the form or, when
 * `source` is "footer-newsletter", the footer's email field. Unknown keys are ignored
 * and values are trimmed. Products arrive as one comma-separated value, the
 * way the shared form sends a checkbox group. Messages are written for the
 * visitor. The server is the authority; the browser only mirrors these rules.
 */
export function validateWaitlistSubmission(
  submittedValues: Record<string, string>
): WaitlistValidationResult {
  const read = (fieldName: WaitlistFieldName) =>
    (submittedValues[fieldName] ?? "").trim();
  const fieldErrors: Partial<Record<WaitlistFieldName, string>> = {};

  if ((submittedValues["source"] ?? "").trim() === FOOTER_NEWSLETTER_SOURCE) {
    return validateNewsletterSubmission(read("email"));
  }

  const fullName = read("fullName").replace(/\s+/g, " ");
  if (fullName === "") {
    fieldErrors.fullName = requiredMessage("fullName");
  } else if (
    fullName.length < WAITLIST_FIELD_LIMITS.fullName.minimum ||
    fullName.length > WAITLIST_FIELD_LIMITS.fullName.maximum
  ) {
    fieldErrors.fullName = `Your name must be between ${WAITLIST_FIELD_LIMITS.fullName.minimum} and ${WAITLIST_FIELD_LIMITS.fullName.maximum} characters.`;
  } else if (!FULL_NAME_PATTERN.test(fullName)) {
    fieldErrors.fullName = "Use letters, spaces, hyphens and apostrophes only.";
  }

  const email = read("email");
  const emailError = validateEmail(email);
  if (emailError) {
    fieldErrors.email = emailError;
  }

  const organizationName = read("organizationName").replace(/\s+/g, " ");
  if (organizationName === "") {
    fieldErrors.organizationName = requiredMessage("organizationName");
  } else if (
    organizationName.length < WAITLIST_FIELD_LIMITS.organizationName.minimum ||
    organizationName.length > WAITLIST_FIELD_LIMITS.organizationName.maximum
  ) {
    fieldErrors.organizationName = `Your organisation's name must be between ${WAITLIST_FIELD_LIMITS.organizationName.minimum} and ${WAITLIST_FIELD_LIMITS.organizationName.maximum} characters.`;
  }

  const phoneNumber = read("phoneNumber").replace(/\s+/g, " ");
  if (
    phoneNumber !== "" &&
    (phoneNumber.length < WAITLIST_FIELD_LIMITS.phoneNumber.minimum ||
      phoneNumber.length > WAITLIST_FIELD_LIMITS.phoneNumber.maximum ||
      !PHONE_NUMBER_PATTERN.test(phoneNumber))
  ) {
    fieldErrors.phoneNumber =
      "Enter a phone number of 7 to 20 digits, such as +234 803 000 0000.";
  }

  const organizationType = read("organizationType");
  if (organizationType === "") {
    fieldErrors.organizationType = requiredMessage("organizationType");
  } else if (
    !(WAITLIST_ORGANIZATION_TYPES as readonly string[]).includes(
      organizationType
    )
  ) {
    fieldErrors.organizationType = "Choose one of the listed options.";
  }

  const productsOfInterest = [
    ...new Set(
      read("productsOfInterest")
        .split(",")
        .map((productName) => productName.trim())
        .filter((productName) => productName !== "")
    ),
  ];
  if (
    productsOfInterest.some((productName) => !PRODUCT_NAMES.has(productName))
  ) {
    fieldErrors.productsOfInterest = "Choose from the listed products.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { outcome: "rejected", fieldErrors };
  }

  return {
    outcome: "accepted",
    signup: {
      source: "waitlist-form",
      fullName,
      email,
      organizationName,
      organizationType,
      phoneNumber,
      productsOfInterest,
      wantsProductUpdates:
        read("wantsProductUpdates") === TICKED_CHECKBOX_VALUE,
    },
  };
}
