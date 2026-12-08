import Image from "next/image";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { MarketingHero } from "@okrenahealth/ui/components/marketing-hero";
import { MarketingFloatingScreens } from "@okrenahealth/ui/components/marketing-floating-screens";
import { MarketingFormReplay } from "@okrenahealth/ui/components/marketing-form-replay";
import { RadiantArcsIllustration } from "@okrenahealth/ui/illustrations/radiant-arcs-illustration";
import { HOMEPAGE_HERO_CONTENT } from "~/features/homepage/config/homepage-content";
import { WAITLIST_ACTION } from "~/features/site-navigation/config/site-navigation";
import { SamePageSectionLink } from "~/shared/navigation/components/same-page-section-link";

const { productScreens } = HOMEPAGE_HERO_CONTENT;

/** Widest the stage is drawn, in pixels, and narrowest (on phones). */
const STAGE_LARGEST_WIDTH = 1200;
const STAGE_SMALLEST_WIDTH = 672;

/**
 * The homepage hero, as in Figma: promise, two actions, product screens. The
 * screens float as separate cards, and the field ends in a curve, as on
 * bamboohr.com.
 */
export default function Hero() {
  return (
    <MarketingHero
      identifier={HOMEPAGE_HERO_CONTENT.identifier}
      fieldClassName="bg-hero-field text-primary-foreground"
      decoration={<RadiantArcsIllustration className="text-hero-arc" />}
      heading={HOMEPAGE_HERO_CONTENT.heading}
      lede={<p>{HOMEPAGE_HERO_CONTENT.lede}</p>}
      actions={
        <>
          <ActionLink
            variant="accent"
            size="extraLarge"
            className="w-full sm:w-auto"
          >
            <SamePageSectionLink href={WAITLIST_ACTION.destination}>
              {WAITLIST_ACTION.label}
            </SamePageSectionLink>
          </ActionLink>
          <ActionLink
            variant="inverseText"
            size="extraLarge"
            className="w-full sm:w-auto"
          >
            <SamePageSectionLink
              href={HOMEPAGE_HERO_CONTENT.exploreAction.destination}
            >
              {HOMEPAGE_HERO_CONTENT.exploreAction.label}
            </SamePageSectionLink>
          </ActionLink>
        </>
      }
      mediaAspectRatio={productScreens.stageAspectRatio}
      mediaOverhang={0.4}
      mediaFocus={productScreens.focus}
      media={
        <MarketingFloatingScreens
          aspectRatio={productScreens.stageAspectRatio}
          label={productScreens.label}
          screens={productScreens.screens.map((screen) => ({
            ...screen.position,
            aspectRatio: screen.width / screen.height,
            image:
              "form" in screen ? (
                <MarketingFormReplay {...screen.form} />
              ) : (
                <Image
                  src={screen.source}
                  alt=""
                  fill
                  preload
                  sizes={`(min-width: 1328px) ${Math.round((screen.position.width / 100) * STAGE_LARGEST_WIDTH)}px, max(${screen.position.width}vw, ${Math.round((screen.position.width / 100) * STAGE_SMALLEST_WIDTH)}px)`}
                />
              ),
          }))}
        />
      }
    />
  );
}
