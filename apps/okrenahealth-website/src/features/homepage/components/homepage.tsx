import AfricanConditions from "~/features/homepage/components/african-conditions";
import BuiltFor from "~/features/homepage/components/built-for";
import Ecosystem from "~/features/homepage/components/ecosystem";
import Hero from "~/features/homepage/components/hero";
import ProductSuite from "~/features/homepage/components/product-suite";
import TrustedBy from "~/features/homepage/components/trusted-by";
import WaitlistSection from "~/features/waitlist/components/waitlist-section";
import { ClosingCall } from "~/shared/page-sections/components/closing-call";

/** The homepage, in the Figma design's order. */
export default function Homepage() {
  return (
    <>
      <Hero />
      {/* Renders nothing until an organisation agrees to appear. */}
      <TrustedBy />
      <ProductSuite />
      <AfricanConditions />
      <BuiltFor />
      <Ecosystem />
      <WaitlistSection />
      {/* Keeps the `#contact` anchor for existing links. */}
      <ClosingCall identifier="contact" />
    </>
  );
}
