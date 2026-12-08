import { MarketingHoldingPage } from "@okrenahealth/ui/components/marketing-holding-page";
import { OkrenaHealthLogo } from "~/components/ui/okrena-health-brand";
import { COMPANY_WHATSAPP_DESTINATION } from "~/config/company-phone";
import { SITE_MAINTENANCE_CONTENT } from "~/features/site-maintenance/config/site-maintenance";

/**
 * The page every visitor sees while the site is hidden: the Okrena Health
 * brand, a short explanation, and the company WhatsApp line.
 */
export function SiteMaintenancePage() {
  return (
    <MarketingHoldingPage
      brand={<OkrenaHealthLogo size="large" />}
      heading={SITE_MAINTENANCE_CONTENT.heading}
      description={SITE_MAINTENANCE_CONTENT.description}
      action={
        <a
          href={COMPANY_WHATSAPP_DESTINATION}
          target="_blank"
          rel="noopener noreferrer"
        >
          {SITE_MAINTENANCE_CONTENT.whatsAppActionLabel}
        </a>
      }
    />
  );
}
