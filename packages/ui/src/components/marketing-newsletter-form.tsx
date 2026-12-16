"use client";

import type { FormEvent } from "react";
import { useId, useRef, useState } from "react";

import { SuccessIcon } from "@okrenahealth/icons";
import { ActionButton } from "@okrenahealth/ui/components/action-button";
import { MARKETING_ENQUIRY_WEBSITE_FIELD_NAME } from "@okrenahealth/ui/forms/marketing-enquiry";
import { sendEnquirySubmission } from "@okrenahealth/ui/forms/send-enquiry-submission";
import { Input } from "@okrenahealth/ui/primitives/input";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** Deliberately permissive; the server has the final say. */
const EMAIL_ADDRESS_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type NewsletterState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "subscribed"; message: string }
  | { kind: "failed"; message: string };

/**
 * A one-field email sign-up, such as a footer newsletter. It sends
 * `{ email, ...extraValues }` with the shared form contract, so a server
 * route can tell where the sign-up came from, and confirms in place.
 */
export function MarketingNewsletterForm({
  heading,
  endpoint,
  extraValues,
  emailLabel,
  placeholder,
  submitLabel,
  submittingLabel,
  successMessage,
  invalidEmailMessage,
  failureMessage,
  className,
}: {
  heading: string;
  endpoint: string;
  /** Sent alongside the email, such as `{ source: "footer-newsletter" }`. */
  extraValues?: Readonly<Record<string, string>>;
  /** Names the field for assistive technology; the heading is visible. */
  emailLabel: string;
  placeholder: string;
  submitLabel: string;
  submittingLabel: string;
  successMessage: string;
  invalidEmailMessage: string;
  /** Shown when the request fails without a message from the server. */
  failureMessage: string;
  className?: string;
}) {
  const identifierBase = useId();
  const headingIdentifier = `${identifierBase}-heading`;
  const emailIdentifier = `${identifierBase}-email`;
  const messageIdentifier = `${identifierBase}-message`;
  const emailReference = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<NewsletterState>({ kind: "idle" });

  async function handleSubmission(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    const formData = new FormData(formEvent.currentTarget);
    const email = String(formData.get("email") ?? "").trim();

    if (!EMAIL_ADDRESS_PATTERN.test(email)) {
      setState({ kind: "failed", message: invalidEmailMessage });
      emailReference.current?.focus();
      return;
    }

    setState({ kind: "submitting" });

    try {
      const submissionResponse = await sendEnquirySubmission(endpoint, {
        ...extraValues,
        email,
        [MARKETING_ENQUIRY_WEBSITE_FIELD_NAME]: String(
          formData.get(MARKETING_ENQUIRY_WEBSITE_FIELD_NAME) ?? ""
        ),
      });

      if (
        submissionResponse?.status === "saved" ||
        submissionResponse?.status === "alreadyReceived"
      ) {
        setState({ kind: "subscribed", message: successMessage });
        return;
      }

      setState({
        kind: "failed",
        message:
          submissionResponse?.fieldErrors?.["email"] ??
          submissionResponse?.message ??
          failureMessage,
      });
    } catch {
      setState({ kind: "failed", message: failureMessage });
    }

    emailReference.current?.focus();
  }

  return (
    <div className={className}>
      <h2 id={headingIdentifier} className="text-sm font-semibold text-primary">
        {heading}
      </h2>
      {state.kind === "subscribed" ? (
        <p
          role="status"
          className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-primary"
        >
          <SuccessIcon
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-success"
          />
          {state.message}
        </p>
      ) : (
        <form
          action={endpoint}
          method="post"
          noValidate
          onSubmit={handleSubmission}
          aria-labelledby={headingIdentifier}
          aria-busy={state.kind === "submitting"}
          className="mt-3"
        >
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={`${identifierBase}-website`}>Website</label>
            <input
              id={`${identifierBase}-website`}
              name={MARKETING_ENQUIRY_WEBSITE_FIELD_NAME}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor={emailIdentifier} className="sr-only">
              {emailLabel}
            </label>
            <Input
              ref={emailReference}
              id={emailIdentifier}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              controlSize="large"
              placeholder={placeholder}
              maxLength={254}
              required
              aria-invalid={state.kind === "failed" || undefined}
              aria-describedby={
                state.kind === "failed" ? messageIdentifier : undefined
              }
              className="sm:flex-1"
            />
            <ActionButton
              type="submit"
              shape="pill"
              isLoading={state.kind === "submitting"}
              loadingText={submittingLabel}
              className="shrink-0"
            >
              {submitLabel}
            </ActionButton>
          </div>
          <p
            id={messageIdentifier}
            role="alert"
            className={cn(
              "mt-2 text-sm text-destructive",
              state.kind !== "failed" && "sr-only"
            )}
          >
            {state.kind === "failed" ? state.message : ""}
          </p>
        </form>
      )}
    </div>
  );
}
