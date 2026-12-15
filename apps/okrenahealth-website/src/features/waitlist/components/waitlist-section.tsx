import { MarketingCheckList } from "@okrenahealth/ui/components/marketing-check-list";
import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { MarketingEnquiryForm } from "@okrenahealth/ui/components/marketing-contact";
import { WAITLIST_CONTENT } from "~/features/waitlist/config/waitlist-content";
import { WAITLIST_FIELD_GROUPS } from "~/features/waitlist/config/waitlist-fields";

/**
 * "Get a head start on better healthcare.": why to join beside the waitlist
 * form. The section's `#waitlist` anchor is where every "Join Waitlist"
 * button leads.
 */
export default function WaitlistSection() {
  const { form } = WAITLIST_CONTENT;

  return (
    <MarketingContentSection
      identifier={WAITLIST_CONTENT.identifier}
      heading={WAITLIST_CONTENT.heading}
      introduction={<p>{WAITLIST_CONTENT.introduction}</p>}
      mediaWidth="wide"
      revealContent
      media={
        <MarketingEnquiryForm
          heading={form.heading}
          headingLevel={3}
          description={form.description}
          fieldGroups={WAITLIST_FIELD_GROUPS}
          endpoint={form.endpoint}
          submitLabel={form.submitLabel}
          submittingLabel={form.submittingLabel}
          fullWidthSubmit
          successHeading={form.successHeading}
          successMessage={form.successMessage}
          resetLabel={form.resetLabel}
          failureMessage={form.failureMessage}
        />
      }
    >
      <MarketingCheckList
        label={WAITLIST_CONTENT.benefitsLabel}
        items={WAITLIST_CONTENT.benefits}
        className="mx-auto w-fit border-t border-border pt-6 text-start lg:mx-0"
      />
    </MarketingContentSection>
  );
}
