/**
 * The route that renders the holding page. While maintenance mode is on, the
 * proxy (`src/proxy.ts`) shows it in place of every page; while it is off,
 * the route answers "not found".
 */
export const SITE_MAINTENANCE_ROUTE = "/maintenance";

/** How long visitors and crawlers are told to wait before trying again. */
export const SITE_MAINTENANCE_RETRY_AFTER_SECONDS = 86_400;

/** The values of `MAINTENANCE_MODE` that turn maintenance mode on. */
const MAINTENANCE_MODE_ON_VALUES: readonly string[] = ["on", "true"];

/**
 * Whether the site is hidden behind the holding page. It reads the
 * server-only `MAINTENANCE_MODE` variable on every request, so it is set in
 * the hosting environment (Vercel's Production environment) rather than in
 * code; previews and local development leave it unset and show the full site.
 */
export function isSiteUnderMaintenance(): boolean {
  const configuredValue = process.env.MAINTENANCE_MODE?.trim().toLowerCase();
  return (
    configuredValue !== undefined &&
    MAINTENANCE_MODE_ON_VALUES.includes(configuredValue)
  );
}

/** Copy for the holding page and for requests refused while it is shown. */
export const SITE_MAINTENANCE_CONTENT = {
  metadataTitle: "Under development",
  metadataDescription:
    "Our website is being updated and is unavailable for now. Please check back soon.",
  heading: "Our website is being updated",
  description:
    "We are making changes to this site, so it is unavailable for now. Please check back soon. Our team is still here if you need us.",
  whatsAppActionLabel: "Chat on WhatsApp",
  /** Returned by the API routes while the site is hidden. */
  unavailableRequestMessage:
    "Our website is being updated, so we cannot accept this request right now. Please try again later.",
} as const;
