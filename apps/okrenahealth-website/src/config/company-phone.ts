/** The company's phone line, written in international form for display. */
export const COMPANY_PHONE_NUMBER = "+234 813 618 7042";

/** The same line without spaces or the plus sign, as WhatsApp expects it. */
const COMPANY_PHONE_DIGITS = COMPANY_PHONE_NUMBER.replace(/\D/g, "");

/**
 * The line as callers in Nigeria dial it, a leading 0 in place of the country
 * code, grouped 4-3-4 with hyphens: 0813-618-7042.
 */
const COMPANY_PHONE_LOCAL_DIGITS = `0${COMPANY_PHONE_DIGITS.slice(3)}`;
export const COMPANY_PHONE_LOCAL_NUMBER = [
  COMPANY_PHONE_LOCAL_DIGITS.slice(0, 4),
  COMPANY_PHONE_LOCAL_DIGITS.slice(4, 7),
  COMPANY_PHONE_LOCAL_DIGITS.slice(7),
].join("-");

/** Calls the line from a phone, or opens the visitor's calling app. */
export const COMPANY_PHONE_DESTINATION = `tel:+${COMPANY_PHONE_DIGITS}`;

/**
 * Opens a WhatsApp chat with the company line, using WhatsApp's documented
 * click-to-chat address.
 */
export const COMPANY_WHATSAPP_DESTINATION = `https://wa.me/${COMPANY_PHONE_DIGITS}`;
