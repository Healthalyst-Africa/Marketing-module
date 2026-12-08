/** The company's phone line, written in international form for display. */
export const COMPANY_PHONE_NUMBER = "+234 813 618 7042";

/** The same line without spaces or the plus sign, as WhatsApp expects it. */
const COMPANY_PHONE_DIGITS = COMPANY_PHONE_NUMBER.replace(/\D/g, "");

/**
 * The line as callers in Nigeria dial it, as the header shows it in the
 * Figma design: a leading 0 in place of the country code.
 */
export const COMPANY_PHONE_LOCAL_NUMBER = `0${COMPANY_PHONE_DIGITS.slice(3)}`;

/** Calls the line from a phone, or opens the visitor's calling app. */
export const COMPANY_PHONE_DESTINATION = `tel:+${COMPANY_PHONE_DIGITS}`;

/**
 * Opens a WhatsApp chat with the company line, using WhatsApp's documented
 * click-to-chat address.
 */
export const COMPANY_WHATSAPP_DESTINATION = `https://wa.me/${COMPANY_PHONE_DIGITS}`;
