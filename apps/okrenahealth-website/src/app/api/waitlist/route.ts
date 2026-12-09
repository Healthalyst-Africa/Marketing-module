import {
  MARKETING_ENQUIRY_WEBSITE_FIELD_NAME,
  type MarketingEnquirySubmissionResponse,
} from "@okrenahealth/ui/forms/marketing-enquiry";

import { WAITLIST_MESSAGES } from "~/features/waitlist/config/waitlist-content";
import { sendWaitlistAcknowledgement } from "~/features/waitlist/services/waitlist-acknowledgement";
import {
  storeWaitlistSignup,
  type WaitlistStorageOutcome,
} from "~/features/waitlist/services/waitlist-storage";
import {
  hasExceededWaitlistLimit,
  recordWaitlistAttempt,
} from "~/features/waitlist/utilities/waitlist-throttle";
import { validateWaitlistSubmission } from "~/features/waitlist/utilities/waitlist-validation";
import { readClientAddress } from "~/shared/requests/utilities/read-client-address";

/**
 * Adds a visitor to the waitlist in Neon, then sends a confirmation through
 * Resend. Responses use the shared form's `{ status, message }` contract.
 */

export const runtime = "nodejs";

const THROTTLE_WAIT_IN_SECONDS = 600;

function respond(
  submissionResponse: MarketingEnquirySubmissionResponse,
  statusCode: number,
  headers?: Record<string, string>
): Response {
  return Response.json(submissionResponse, { status: statusCode, headers });
}

/** Reads a JSON body of text values; anything else is unreadable. */
async function readSubmittedValues(
  request: Request
): Promise<Record<string, string> | null> {
  try {
    const parsedBody: unknown = await request.json();

    if (
      typeof parsedBody !== "object" ||
      parsedBody === null ||
      Array.isArray(parsedBody)
    ) {
      return null;
    }

    const submittedValues: Record<string, string> = {};

    for (const [fieldName, submittedValue] of Object.entries(parsedBody)) {
      if (typeof submittedValue !== "string") {
        return null;
      }

      submittedValues[fieldName] = submittedValue;
    }

    return submittedValues;
  } catch {
    return null;
  }
}

export async function POST(request: Request): Promise<Response> {
  const clientAddress = readClientAddress(request);

  if (hasExceededWaitlistLimit(clientAddress)) {
    return respond(
      { status: "throttled", message: WAITLIST_MESSAGES.throttled },
      429,
      { "Retry-After": String(THROTTLE_WAIT_IN_SECONDS) }
    );
  }

  const submittedValues = await readSubmittedValues(request);

  if (!submittedValues) {
    return respond(
      {
        status: "malformedRequest",
        message: WAITLIST_MESSAGES.malformedRequest,
      },
      400
    );
  }

  // A filled hidden field is an automated sign-up: answer as if it worked,
  // so the attempt is not revealed, and store nothing.
  if (
    (submittedValues[MARKETING_ENQUIRY_WEBSITE_FIELD_NAME] ?? "").trim() !== ""
  ) {
    return respond({ status: "saved" }, 201);
  }

  recordWaitlistAttempt(clientAddress);

  const validationResult = validateWaitlistSubmission(submittedValues);

  if (validationResult.outcome === "rejected") {
    return respond(
      {
        status: "invalid",
        message: WAITLIST_MESSAGES.invalid,
        fieldErrors: validationResult.fieldErrors,
      },
      422
    );
  }

  let storageOutcome: WaitlistStorageOutcome;

  try {
    storageOutcome = await storeWaitlistSignup(validationResult.signup);
  } catch (error) {
    console.error(
      "Waitlist storage failed:",
      error instanceof Error ? error.message : "unknown error"
    );

    return respond(
      { status: "unavailable", message: WAITLIST_MESSAGES.unavailable },
      503
    );
  }

  // A repeat sign-up gets the same answer as a new one and no second email,
  // so the form never reveals whether an address is already on the list.
  if (storageOutcome.outcome === "alreadyOnList") {
    return respond({ status: "saved" }, 201);
  }

  const acknowledgementOutcome = await sendWaitlistAcknowledgement(
    validationResult.signup
  );

  return acknowledgementOutcome.outcome === "unavailable"
    ? respond(
        { status: "saved", message: WAITLIST_MESSAGES.acknowledgementFailed },
        201
      )
    : respond({ status: "saved" }, 201);
}
