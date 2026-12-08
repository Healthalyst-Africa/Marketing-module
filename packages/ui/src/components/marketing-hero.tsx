import type { CSSProperties, ReactNode } from "react";
import { MarketingContainer } from "@okrenahealth/ui/components/marketing-section";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * The picture's width: the container's, up to 1248 px, but never under
 * 672 px, so on phones it stays legible and is cropped at both sides (the
 * section clips it). It is centred while it fits; below 712 px (672 px plus
 * the page margins) the point at `mediaFocus` is centred instead. The spacer
 * below the field shares these classes: inside each, the overhang is a
 * percentage, which is measured against this width.
 */
const MEDIA_WIDTH_CLASSES =
  "ml-[50%] w-full min-w-[42rem] max-w-[78rem] -translate-x-1/2 max-[711px]:translate-x-[calc(var(--hero-media-focus)*-100%)]";

/**
 * A centred hero on a brand field: the page's one `h1`, a lede, the actions,
 * and a wide picture of the product that rises out of the field, its lower
 * part resting on the page below. The field's lower edge is a sweep in the
 * page colour, low on the left and rising to the right.
 *
 * The field's colour comes from `fieldClassName` (a background and a text
 * colour), so the composition stays product neutral. `decoration` sits behind
 * everything inside the field, clipped to it; its owner hides it from
 * assistive technology.
 *
 * `media` fills a box of `mediaAspectRatio` (width over height), such as a
 * Next.js `Image` with `fill` or `MarketingFloatingScreens`. `mediaOverhang` is the share
 * of its height that hangs below the field: 0 keeps it inside, 0.5 halves it.
 * `mediaFocus` is the point across the picture, from 0 (left) to 1 (right),
 * kept in the middle of the screen where the picture is cropped on phones.
 */
export function MarketingHero({
  identifier,
  heading,
  lede,
  actions,
  media,
  mediaAspectRatio,
  mediaOverhang = 0.4,
  mediaFocus = 0.5,
  decoration,
  fieldClassName,
  className,
}: {
  identifier?: string;
  heading: ReactNode;
  lede: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  mediaAspectRatio?: number;
  mediaOverhang?: number;
  mediaFocus?: number;
  decoration?: ReactNode;
  fieldClassName: string;
  className?: string;
}) {
  const headingIdentifier = identifier ? `${identifier}-heading` : undefined;
  /*
   * Vertical margins and padding in percent are measured against the width
   * of the containing block, which here is the picture's own width, so the
   * overhang tracks the picture at every screen size.
   */
  const overhangStyle =
    media && mediaAspectRatio
      ? ({
          "--hero-media-overhang": `${(mediaOverhang / mediaAspectRatio) * 100}%`,
          "--hero-media-focus": mediaFocus,
        } as CSSProperties)
      : undefined;

  return (
    <section
      id={identifier}
      aria-labelledby={headingIdentifier}
      className={cn("relative overflow-x-clip", className)}
      style={overhangStyle}
    >
      {/* A new formatting context keeps the picture's negative margin inside
          the field, which therefore ends part way down the picture. */}
      <div className={cn("relative isolate flow-root", fieldClassName)}>
        {decoration && (
          <div className="absolute inset-0 -z-10 overflow-hidden">
            {decoration}
          </div>
        )}
        {/* The field ends in a sweep, low on the left and rising to the
            right, in the page colour, behind the picture. It reaches a pixel
            past the field so no hairline of the field shows beneath it. */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px -z-10 h-[clamp(4rem,11vw,10rem)] w-full text-background"
        >
          <path
            d="M0 200V172C260 190 540 184 810 146C1050 112 1270 58 1440 0V200Z"
            fill="currentColor"
          />
        </svg>
        <MarketingContainer className="pt-16 text-center md:pt-24 lg:pt-28">
          <div className="mx-auto max-w-[58rem]">
            <h1
              id={headingIdentifier}
              className="text-balance font-serif text-display font-normal"
            >
              {heading}
            </h1>
            <div className="mx-auto mt-6 max-w-[52rem] text-pretty text-lede opacity-90">
              {lede}
            </div>
            {actions && (
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                {actions}
              </div>
            )}
          </div>
          {media && mediaAspectRatio ? (
            <div className={cn("mt-12", MEDIA_WIDTH_CLASSES)}>
              <div
                className="relative mb-[calc(var(--hero-media-overhang)*-1)]"
                style={{ aspectRatio: mediaAspectRatio }}
              >
                {media}
              </div>
            </div>
          ) : (
            <div className="pb-16 md:pb-24" />
          )}
        </MarketingContainer>
      </div>
      {media && mediaAspectRatio && (
        <MarketingContainer>
          <div aria-hidden="true" className={MEDIA_WIDTH_CLASSES}>
            <div className="pt-[var(--hero-media-overhang)]" />
          </div>
        </MarketingContainer>
      )}
    </section>
  );
}
