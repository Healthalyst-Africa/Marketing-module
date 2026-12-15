import type { ReactNode } from "react";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * A section of an inner page on the white surface: a heading, an optional
 * short introduction and actions, and the section's content.
 *
 * - `stacked` places the content below the heading.
 * - `split` places the heading and introduction in a narrower column beside
 *   the content on wide screens, like the contact page's side column.
 * - With `media`, the heading, introduction and content sit beside the media,
 *   such as a photograph, which takes the narrower column; the text is
 *   centred vertically against the media. Below large screens, where they
 *   stack, the heading and introduction are centred. `mediaWidth="wide"`
 *   gives the media the wider column instead, as the waitlist form has in
 *   the design: text 505, gap 125 and media 610 of 1240 units.
 * - `alignment="center"` centres a stacked section's heading, introduction
 *   and actions above its content.
 * - `mediaPosition="start"` puts the media before the text from laptops up,
 *   so feature rows can alternate sides. `headingSize="subsection"` sets the
 *   heading in the smaller step Figma uses inside those rows.
 * - `mediaWidth="half"` gives text and media equal columns.
 * - `tone` sets the surface: `default` (white), `page` (the page's own
 *   off-white, so white cards stand out on it), `panel` (the soft green-grey
 *   of product panels), `brand` (the brand-colour
 *   band, light text), `ink` (the near-black band, light text) or `subtle` (the subtle accent band). A page uses at
 *   most one of each band.
 * - `decoration` places a decorative layer, such as
 *   `ContourPatternIllustration`, behind the content.
 *
 * Sections are separated by space only, never by dividing lines.
 */
export function MarketingContentSection({
  identifier,
  heading,
  introduction,
  actions,
  media,
  mediaWidth = "narrow",
  mediaPosition = "end",
  headingSize = "section",
  introductionSize = "body",
  introductionWidth = "default",
  layout = "stacked",
  alignment = "start",
  tone = "default",
  decoration,
  revealContent = false,
  children,
}: {
  /** Anchor for links to this section; also names its heading. */
  identifier: string;
  heading: ReactNode;
  /** One or more paragraphs under the heading. */
  introduction?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  /** `narrow` (default): five of twelve columns. `wide`: the wider column. */
  mediaWidth?: "narrow" | "wide" | "half";
  /** `end` (default): media after the text. `start`: before it, from laptops up. */
  mediaPosition?: "start" | "end";
  /** `section` (default): the section step. `subsection`: the smaller step for feature rows. */
  headingSize?: "section" | "subsection";
  /** `large` sets the introduction in the 24 px card-title step, as statements do in Figma. */
  introductionSize?: "body" | "large";
  /** `medium` runs the introduction to 880 px; `full` to the container's width. */
  introductionWidth?: "default" | "medium" | "full";
  layout?: "stacked" | "split";
  /** Applies to stacked sections without media. */
  alignment?: "start" | "center";
  tone?: "default" | "page" | "panel" | "brand" | "ink" | "subtle";
  /** A decorative layer behind the content, hidden from assistive technology. */
  decoration?: ReactNode;
  /**
   * Fades and lifts the content in as it scrolls into view, leaving the
   * section's surface and decoration still. Off under reduced motion.
   */
  revealContent?: boolean;
  children?: ReactNode;
}) {
  const headingIdentifier = `${identifier}-heading`;
  const hasMedia = media !== undefined;
  const hasWideMedia = hasMedia && mediaWidth === "wide";
  const hasHalfMedia = hasMedia && mediaWidth === "half";
  const isSplit = layout === "split" && !hasMedia;
  const isCentered = alignment === "center" && !isSplit && !hasMedia;
  const isBrand = tone === "brand" || tone === "ink";

  const opening = (
    <div
      className={cn(
        !isSplit && !hasMedia && !isCentered && "max-w-[68ch]",
        /* Centred headings get room for one line; the introduction keeps its own measure. */
        isCentered &&
          cn(
            "mx-auto text-center",
            introductionWidth === "default" ? "max-w-[56rem]" : "max-w-none"
          ),
        /* Beside media: centred while stacked on smaller screens, at the start beside it. */
        hasMedia && "text-center lg:text-start"
      )}
    >
      <h2
        id={headingIdentifier}
        className={cn(
          "text-balance font-bold",
          headingSize === "subsection" ? "text-subsection" : "text-section",
          isBrand ? "text-primary-foreground" : "text-foreground"
        )}
      >
        {heading}
      </h2>
      {introduction && (
        <div
          className={cn(
            "flex flex-col gap-4 [&_p]:font-normal",
            introductionSize === "large" ? "text-card-title" : "text-body",
            introductionWidth === "default" && "max-w-[68ch]",
            introductionWidth === "medium" && "max-w-[880px]",
            isBrand ? "text-primary-foreground/85" : "text-muted-foreground",
            isCentered && "mx-auto",
            hasMedia && "mx-auto lg:mx-0"
          )}
        >
          {introduction}
        </div>
      )}
      {actions && (
        <div
          className={cn(
            "mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4",
            isCentered && "justify-center"
          )}
        >
          {actions}
        </div>
      )}
    </div>
  );

  /**
   * With `revealContent`, the heading block and media each rise in on their
   * own as the section scrolls into view; group content (a feature grid, a
   * sequence, a record list) cascades its own items in through its `stagger`
   * property, so the content animates while the section's surface stays still.
   */
  const revealedOpening = revealContent ? (
    <MarketingReveal appearance="rise">{opening}</MarketingReveal>
  ) : (
    opening
  );
  const revealedMedia =
    revealContent && hasMedia ? (
      <MarketingReveal appearance="rise">{media}</MarketingReveal>
    ) : (
      media
    );

  const content = (
    <MarketingContainer
      className={cn(
        "grid grid-cols-1 gap-10",
        decoration !== undefined && "relative",
        (isSplit || (hasMedia && !hasWideMedia && !hasHalfMedia)) &&
          "lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16",
        hasHalfMedia && "lg:grid-cols-2 lg:gap-x-14",
        hasWideMedia &&
          (mediaPosition === "start"
            ? "lg:grid-cols-[610fr_505fr] lg:gap-x-[10%]"
            : "lg:grid-cols-[505fr_610fr] lg:gap-x-[10%]"),
        isSplit && "lg:items-start",
        hasMedia && "lg:items-center"
      )}
    >
      {hasMedia ? (
        <>
          <div
            className={cn(
              "flex flex-col gap-10",
              !hasWideMedia && !hasHalfMedia && "lg:col-span-7"
            )}
          >
            {revealedOpening}
            {children}
          </div>
          <div
            className={cn(
              !hasWideMedia && !hasHalfMedia && "lg:col-span-5",
              mediaPosition === "start" && "lg:order-first"
            )}
          >
            {revealedMedia}
          </div>
        </>
      ) : (
        <>
          <div className={cn(isSplit && "lg:col-span-5")}>
            {revealedOpening}
          </div>
          {children && (
            <div className={cn(isSplit && "lg:col-span-7")}>{children}</div>
          )}
        </>
      )}
    </MarketingContainer>
  );

  return (
    <MarketingSection
      id={identifier}
      aria-labelledby={headingIdentifier}
      className={cn(
        "py-12 md:py-20",
        tone === "default" && "bg-card",
        tone === "page" && "bg-background",
        tone === "panel" && "bg-panel",
        tone === "brand" && "bg-primary text-primary-foreground",
        tone === "ink" && "bg-ink text-primary-foreground",
        tone === "subtle" && "bg-accent-subtle",
        decoration !== undefined && "relative isolate overflow-hidden"
      )}
    >
      {decoration}
      {content}
    </MarketingSection>
  );
}
