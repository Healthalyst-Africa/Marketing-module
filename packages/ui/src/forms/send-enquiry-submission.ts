import type {
  MarketingEnquirySubmissionResponse,
  MarketingEnquirySubmissionStatus,
} from "@okrenahealth/ui/forms/marketing-enquiry";

const SUBMISSION_STATUSES: readonly string[] = [
  "saved",
  "alreadyReceived",
  "invalid",
  "throttled",
  "unavailable",
  "malformedRequest",
];

function isStringRecord(value: unknown): value is Record<string, string> {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return Object.values(value).every((entry) => typeof entry === "string");
}

/**
 * Reads the endpoint body defensively. An unexpected shape is reported as an
 * unsent enquiry rather than rendered as if it had been accepted.
 */
function readSubmissionResponse(
  body: unknown
): MarketingEnquirySubmissionResponse | null {
  if (typeof body !== "object" || body === null) {
    return null;
  }

  const candidate = body as Record<string, unknown>;

  if (
    typeof candidate.status !== "string" ||
    !SUBMISSION_STATUSES.includes(candidate.status)
  ) {
    return null;
  }

  return {
    status: candidate.status as MarketingEnquirySubmissionStatus,
    message:
      typeof candidate.message === "string" ? candidate.message : undefined,
    fieldErrors: isStringRecord(candidate.fieldErrors)
      ? candidate.fieldErrors
      : undefined,
  };
}

/**
 * Posts form values as JSON and reads the endpoint's answer. Resolves to
 * `null` when the answer is not the shared contract; rejects when the request
 * never reached the endpoint.
 */
export async function sendEnquirySubmission(
  endpoint: string,
  fieldValues: Record<string, string>
): Promise<MarketingEnquirySubmissionResponse | null> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fieldValues),
  });

  try {
    return readSubmissionResponse(await response.json());
  } catch {
    return null;
  }
}
