import type {
  FormFieldDefinition,
  FormFieldGroup,
} from "@okrenahealth/ui/types/form-definition";

/** Names of the controls in the waitlist form; also the request keys. */
export type WaitlistFieldName =
  | "fullName"
  | "email"
  | "organizationName"
  | "phoneNumber"
  | "organizationType"
  | "productsOfInterest"
  | "wantsProductUpdates";

/** One field of the waitlist form. */
export type WaitlistField = FormFieldDefinition & { name: WaitlistFieldName };

/** Fields presented together in the waitlist form. */
export type WaitlistFieldGroup = FormFieldGroup<WaitlistField>;

/** Where a sign-up came from. */
export type WaitlistSignupSource = "waitlist-form" | "footer-newsletter";

/** A validated sign-up, ready to be stored. */
export interface WaitlistSignup {
  source: WaitlistSignupSource;
  fullName: string;
  email: string;
  organizationName: string;
  organizationType: string;
  /** Empty when not given. */
  phoneNumber: string;
  productsOfInterest: string[];
  wantsProductUpdates: boolean;
}
