import Image from "next/image";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { MarketingBentoScreens } from "@okrenahealth/ui/components/marketing-bento-screens";
import { MarketingFormReplay } from "@okrenahealth/ui/components/marketing-form-replay";
import { MarketingHero } from "@okrenahealth/ui/components/marketing-hero";
import { RadiantArcsIllustration } from "@okrenahealth/ui/illustrations/radiant-arcs-illustration";
import { HOMEPAGE_HERO_CONTENT } from "~/features/homepage/config/homepage-content";
import { WAITLIST_ACTION } from "~/features/site-navigation/config/site-navigation";
import { SamePageSectionLink } from "~/shared/navigation/components/same-page-section-link";

const { productScreens } = HOMEPAGE_HERO_CONTENT;

/**
 * The homepage hero, as in Figma: promise, two actions, and HealthSchedule
 * at work in a bento grid, two of its forms filling themselves in. The field
 * ends in a curve.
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
      mediaAspectRatio={productScreens.aspectRatio}
      mediaOverhang={0.4}
      mediaFocus={productScreens.focus}
      media={
        <MarketingBentoScreens
          aspectRatio={productScreens.aspectRatio}
          rowCount={productScreens.rowCount}
          label={productScreens.label}
          tiles={productScreens.tiles.map((tile) => ({
            column: tile.column,
            row: tile.row,
            label: tile.label,
            toneClassName: tile.toneClassName,
            bleed: tile.kind === "form" ? "bottom" : "right",
            content:
              tile.kind === "form" ? (
                <MarketingFormReplay {...tile.form} />
              ) : (
                /* Served as captured: resampling blurs the small interface
                   text, and the files are already small. */
                <Image
                  src={tile.source}
                  alt=""
                  width={tile.width}
                  height={tile.height}
                  unoptimized
                  preload
                  className="h-auto max-w-none"
                  style={{ width: `${tile.widthInWindow}%` }}
                />
              ),
          }))}
        />
      }
    />
  );
}
