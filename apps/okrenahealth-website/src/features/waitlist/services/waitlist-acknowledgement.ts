import { Resend } from "resend";

import type { WaitlistSignup } from "~/features/waitlist/types/waitlist-signup";

/** Result of sending a new sign-up their confirmation. */
export type WaitlistAcknowledgementOutcome =
  { outcome: "sent" } | { outcome: "unavailable" };

/** Escapes visitor-controlled text before it goes into the email markup. */
function escapeMarkup(value: string): string {
  const escapedCharacters: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(
    /[&<>"']/g,
    (character) => escapedCharacters[character] ?? character
  );
}

/**
 * Sends a short confirmation to a new sign-up. It repeats none of their
 * details, and says how to leave the list.
 */
export async function sendWaitlistAcknowledgement(
  signup: WaitlistSignup
): Promise<WaitlistAcknowledgementOutcome> {
  const resendApiKey = process.env["RESEND_API_KEY"]?.trim();
  const senderAddress = process.env["RESEND_FROM_EMAIL"]?.trim();

  if (!resendApiKey || !senderAddress) {
    console.error("Waitlist acknowledgement email is not configured.");
    return { outcome: "unavailable" };
  }

  // Nothing the visitor typed is repeated: the address is not yet proven to
  // be theirs, so the email must not carry text an impostor could choose.
  const isNewsletter = signup.source === "footer-newsletter";
  const paragraphs = [
    "Hello,",
    isNewsletter
      ? "Thank you for subscribing to news from Okrena Health. We'll send you product updates and tell you as our products launch."
      : "Thank you for joining the Okrena Health waitlist. You'll be among the first to hear as our products become available.",
    isNewsletter
      ? "We'll only write about Okrena Health and its products."
      : signup.wantsProductUpdates
        ? "You also asked for product updates, so we'll send you news about launches and what's coming next."
        : "We'll only write to you about your place on the waitlist.",
    "If you'd rather not hear from us, reply to this email and we'll remove you.",
    "Okrena Health",
  ];

  try {
    const resendClient = new Resend(resendApiKey);
    const emailResult = await resendClient.emails.send({
      from: senderAddress,
      to: signup.email,
      subject: isNewsletter
        ? "You're subscribed to Okrena Health news"
        : "You're on the Okrena Health waitlist",
      text: paragraphs.join("\n\n"),
      html: paragraphs
        .map((paragraph) => `<p>${escapeMarkup(paragraph)}</p>`)
        .join(""),
    });

    if (emailResult.error) {
      console.error("Waitlist acknowledgement email failed.");
      return { outcome: "unavailable" };
    }

    return { outcome: "sent" };
  } catch {
    console.error("Waitlist acknowledgement email failed.");
    return { outcome: "unavailable" };
  }
}
