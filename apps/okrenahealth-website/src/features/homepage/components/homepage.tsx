import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import BuiltFor from "~/features/homepage/components/built-for";
import Ecosystem from "~/features/homepage/components/ecosystem";
import FAQ from "~/features/homepage/components/faq";
import Hero from "~/features/homepage/components/hero";
import HeroStatistics from "~/features/homepage/components/hero-statistics";
import ProductSuite from "~/features/homepage/components/product-suite";
import TrustedBy from "~/features/homepage/components/trusted-by";
import WhyChooseUs from "~/features/homepage/components/why-choose-us";
import WaitlistSection from "~/features/waitlist/components/waitlist-section";
import HomepageClosingCall from "~/features/homepage/components/homepage-closing-call";

/**
 * The homepage, in the Figma design's order. Each still section fades and
 * rises in as it scrolls into view, the same gentle entrance as the other
 * pages. The hero, the product stack and the ecosystem diagram keep their own
 * motion instead: the stack holds on sticky positioning, which a transformed
 * wrapper would break, and the other two already animate themselves.
 */
export default function Homepage() {
  return (
    <>
      <Hero />
      <MarketingReveal appearance="rise">
        <HeroStatistics />
      </MarketingReveal>
      {/* Renders nothing until an organisation agrees to appear. */}
      <MarketingReveal appearance="rise">
        <TrustedBy />
      </MarketingReveal>
      <ProductSuite />
      <MarketingReveal appearance="rise">
        <WhyChooseUs />
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <BuiltFor />
      </MarketingReveal>
      <Ecosystem />
      <MarketingReveal appearance="rise">
        <WaitlistSection />
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <FAQ />
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <HomepageClosingCall />
      </MarketingReveal>
    </>
  );
}
