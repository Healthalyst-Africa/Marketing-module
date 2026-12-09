/** The homepage waitlist section's copy, worded as in Figma. */
export const WAITLIST_CONTENT = {
  identifier: "waitlist",
  heading: "Get a head start on better healthcare.",
  introduction:
    "We're building a better-connected healthcare experience for Africa. Join our waitlist to be among the first to experience Okrena Health, receive product updates and discover what's coming next.",
  benefitsLabel: "What joining gives you",
  benefits: [
    "Be among the first to explore our products",
    "Get exclusive product updates",
    "Stay informed about product launches",
    "Help shape the future of healthcare technology",
  ],
  form: {
    heading: "Join the waitlist",
    description: "Tell us a little bit about yourself",
    endpoint: "/api/waitlist",
    submitLabel: "Join Waitlist",
    submittingLabel: "Joining",
    successHeading: "You're on the list",
    successMessage:
      "Thank you for joining the Okrena Health waitlist. We've sent a confirmation to your email address, and we'll be in touch as our products become available.",
    resetLabel: "Add someone else",
    failureMessage:
      "We couldn't add you to the waitlist just now. Please check your connection and try again.",
  },
} as const;

/** What the server says, safe to show to the visitor. */
export const WAITLIST_MESSAGES = {
  alreadyOnList:
    "This email address is already on our waitlist, so there's nothing more to do. We'll be in touch as our products become available.",
  acknowledgementFailed:
    "You're on the waitlist, but we couldn't send a confirmation email. There's nothing more you need to do.",
  invalid: "Check the highlighted fields and try again.",
  throttled:
    "We've received several sign-ups from your connection. Please wait a few minutes and try again.",
  unavailable:
    "We couldn't add you to the waitlist just now. Please try again in a few minutes.",
  malformedRequest:
    "Your details could not be read. Please reload the page and try again.",
} as const;
