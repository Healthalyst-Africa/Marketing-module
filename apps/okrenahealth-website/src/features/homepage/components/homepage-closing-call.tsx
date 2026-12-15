import { MarketingClosingBand } from "@okrenahealth/ui/components/marketing-closing-band";
import { HOMEPAGE_CLOSING_CONTENT } from "~/features/homepage/config/homepage-content";
import { WAITLIST_ACTION } from "~/features/site-navigation/config/site-navigation";
import { SamePageSectionLink } from "~/shared/navigation/components/same-page-section-link";

/**
 * The homepage's closing band, as in Figma: a mint card that sends visitors
 * back up to the waitlist.
 */
export default function HomepageClosingCall() {
  return (
    <MarketingClosingBand
      identifier={HOMEPAGE_CLOSING_CONTENT.identifier}
      tone="mint"
      revealContent
      heading={HOMEPAGE_CLOSING_CONTENT.heading}
      description={HOMEPAGE_CLOSING_CONTENT.description}
      action={
        <SamePageSectionLink href={WAITLIST_ACTION.destination}>
          {WAITLIST_ACTION.label}
        </SamePageSectionLink>
      }
    />
  );
}
