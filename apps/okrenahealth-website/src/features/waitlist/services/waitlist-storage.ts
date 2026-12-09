import { neon } from "@neondatabase/serverless";

import type { WaitlistSignup } from "~/features/waitlist/types/waitlist-signup";

/**
 * Backoff before the second and third write attempts, as for the contact
 * form: a slow network path sometimes times out once and then succeeds.
 */
const STORAGE_RETRY_DELAYS_IN_MILLISECONDS = [250, 750];

const MAXIMUM_STORAGE_ATTEMPTS =
  STORAGE_RETRY_DELAYS_IN_MILLISECONDS.length + 1;

/*
 * One row per email address, whatever its case. A repeat sign-up changes
 * nothing, unless it asks for updates the first did not: then that consent
 * and its time are recorded. `inserted` tells a new row from that update;
 * no row means nothing changed.
 */
const INSERT_WAITLIST_SIGNUP_STATEMENT = `
  INSERT INTO waitlist_signups (
    source,
    full_name,
    email_address,
    organization_name,
    organization_type,
    phone_number,
    products_of_interest,
    wants_product_updates,
    updates_consented_at
  )
  VALUES (
    $1::text,
    $2::text,
    $3::text,
    $4::text,
    $5::text,
    $6::text,
    $7::text[],
    $8::boolean,
    CASE WHEN $8::boolean THEN now() ELSE NULL END
  )
  ON CONFLICT ((lower(email_address))) DO UPDATE
    SET wants_product_updates = true,
        updates_consented_at = now()
    WHERE $8::boolean AND NOT waitlist_signups.wants_product_updates
  RETURNING (xmax = 0) AS inserted
`;

/** Outcome of writing one sign-up. */
export type WaitlistStorageOutcome =
  | { outcome: "stored" }
  /** Already on the list; consent to updates may just have been added. */
  | { outcome: "alreadyOnList" };

/**
 * Raised when the sign-up cannot be written. The message is safe to log: it
 * never contains the connection string or the submitted values.
 */
class WaitlistStorageUnavailableError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = "WaitlistStorageUnavailableError";
  }
}

/** A connection that never reached the database, worth one more try. */
function isTransientConnectionFailure(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.message.includes("Error connecting to database") ||
      error.message.includes("fetch failed"))
  );
}

function waitInMilliseconds(delayInMilliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, delayInMilliseconds));
}

/**
 * Writes one validated sign-up to Neon and reports whether it is new.
 *
 * Requires `db/waitlist-signups.sql` to have been applied to the database in
 * `DATABASE_URL`. Every value is a parameter, so submitted text can never
 * change the statement.
 */
export async function storeWaitlistSignup(
  signup: WaitlistSignup
): Promise<WaitlistStorageOutcome> {
  // Read at request time so the secret never reaches a client bundle.
  const connectionString = process.env["DATABASE_URL"]?.trim();

  if (!connectionString) {
    throw new WaitlistStorageUnavailableError(
      "DATABASE_URL is not configured for the server."
    );
  }

  const executeQuery = neon(connectionString);
  const optionalText = (value: string) => (value === "" ? null : value);
  const signupParameters = [
    signup.source,
    optionalText(signup.fullName),
    signup.email,
    optionalText(signup.organizationName),
    optionalText(signup.organizationType),
    optionalText(signup.phoneNumber),
    signup.productsOfInterest,
    signup.wantsProductUpdates,
  ];

  let lastStorageFailure: unknown = null;

  for (
    let attemptNumber = 1;
    attemptNumber <= MAXIMUM_STORAGE_ATTEMPTS;
    attemptNumber += 1
  ) {
    try {
      const insertedRows = await executeQuery.query(
        INSERT_WAITLIST_SIGNUP_STATEMENT,
        signupParameters
      );

      return insertedRows[0]?.["inserted"] === true
        ? { outcome: "stored" }
        : { outcome: "alreadyOnList" };
    } catch (error: unknown) {
      lastStorageFailure = error;

      if (
        attemptNumber >= MAXIMUM_STORAGE_ATTEMPTS ||
        !isTransientConnectionFailure(error)
      ) {
        break;
      }

      await waitInMilliseconds(
        STORAGE_RETRY_DELAYS_IN_MILLISECONDS[attemptNumber - 1]
      );
    }
  }

  throw new WaitlistStorageUnavailableError(
    lastStorageFailure instanceof Error
      ? lastStorageFailure.message
      : "Unknown storage failure."
  );
}
