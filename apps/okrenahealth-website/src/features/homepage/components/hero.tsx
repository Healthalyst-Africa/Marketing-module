import Image from "next/image";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { MarketingFloatingScreens } from "@okrenahealth/ui/components/marketing-floating-screens";
import { MarketingFormReplay } from "@okrenahealth/ui/components/marketing-form-replay";
import { MarketingHero } from "@okrenahealth/ui/components/marketing-hero";
import { MarketingScreenTour } from "@okrenahealth/ui/components/marketing-screen-tour";
import { RadiantArcsGradient } from "@okrenahealth/ui/illustrations/radiant-arcs-gradient";
import {
  HERO_ARCS_CENTRE_BELOW_BOTTOM,
  HERO_ARCS_STOPS,
} from "~/features/homepage/config/hero-arcs";
import { HOMEPAGE_HERO_CONTENT } from "~/features/homepage/config/homepage-content";
import { WAITLIST_ACTION } from "~/features/site-navigation/config/site-navigation";
import { SamePageSectionLink } from "~/shared/navigation/components/same-page-section-link";

const { productScreens } = HOMEPAGE_HERO_CONTENT;

/**
 * The homepage hero, as in Figma: promise, two actions, product screens. The
 * screens float as separate cards, two of them forms that fill themselves
 * in and the others quietly toured, and the field ends in a curve, as on
 * bamboohr.com.
 */
export default function Hero() {
  return (
    <MarketingHero
      identifier={HOMEPAGE_HERO_CONTENT.identifier}
      fieldClassName="bg-hero-field text-primary-foreground"
      decoration={
        <RadiantArcsGradient
          stops={HERO_ARCS_STOPS}
          centreBelowBottom={HERO_ARCS_CENTRE_BELOW_BOTTOM}
        />
      }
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
      mediaAspectRatio={productScreens.aspectRatio}
      mediaOverhang={0.4}
      mediaFocus={productScreens.focus}
      media={
        <MarketingFloatingScreens
          aspectRatio={productScreens.aspectRatio}
          label={productScreens.label}
          screens={productScreens.screens.map((screen) =>
            screen.kind === "form"
              ? {
                  ...screen.position,
                  aspectRatio: screen.aspectRatio,
                  image: <MarketingFormReplay {...screen.form} />,
                }
              : {
                  ...screen.position,
                  /* The card shows the picture's left part, the share of
                     its width that fits. */
                  aspectRatio:
                    screen.width / screen.height / (screen.widthInCard / 100),
                  image: (
                    <MarketingScreenTour
                      pictureWidthInCard={screen.widthInCard}
                      {...screen.tour}
                      picture={
                        /* Served as captured: resampling blurs the small
                           interface text, and the files are already small. */
                        <Image
                          src={screen.source}
                          alt=""
                          width={screen.width}
                          height={screen.height}
                          unoptimized
                          preload
                          className="h-auto"
                        />
                      }
                    />
                  ),
                }
          )}
        />
      }
    />
  );
}
