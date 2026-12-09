import { createAddressThrottle } from "~/shared/requests/utilities/address-throttle";

/** Five sign-ups per address every ten minutes, as for the contact form. */
const waitlistThrottle = createAddressThrottle({
  windowInMilliseconds: 10 * 60 * 1000,
  maximumAttemptsPerWindow: 5,
});

export const hasExceededWaitlistLimit = waitlistThrottle.hasExceededLimit;
export const recordWaitlistAttempt = waitlistThrottle.recordAttempt;
