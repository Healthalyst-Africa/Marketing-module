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
 * The homepage, in the Figma design's order. Each section fades its own
 * content in as it scrolls into view, the same gentle entrance as the other
 * pages, while the section surfaces stay still. The hero, the product stack
 * and the ecosystem diagram keep their own motion instead.
 */
export default function Homepage() {
  return (
    <>
      <Hero />
      <HeroStatistics />
      {/* Renders nothing until an organisation agrees to appear. */}
      <TrustedBy />
      <ProductSuite />
      <WhyChooseUs />
      <BuiltFor />
      <Ecosystem />
      <WaitlistSection />
      <FAQ />
      <HomepageClosingCall />
    </>
  );
}
