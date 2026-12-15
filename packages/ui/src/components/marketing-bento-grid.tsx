import type { ReactNode } from "react";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  REVEAL_CHILD_CLASSNAME,
  revealStaggerDelay,
} from "@okrenahealth/ui/components/marketing-reveal-appearance";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * How a row of cards shares the width from laptops up, in Figma's units of a
 * 1240 wide row: a wide card and a narrow one (715 and 505), a wide card and
 * two narrow ones (610, 295 and 295), or a wider card and a narrow one (800
 * and 420). Below laptops every card takes the full width.
 */
const ROW_PROPORTIONS = {
  "wide-and-narrow": "lg:grid-cols-[715fr_505fr]",
  "wide-and-two-narrow": "lg:grid-cols-[610fr_295fr_295fr]",
  "wider-and-narrow": "lg:grid-cols-[800fr_420fr]",
} as const;

/** How tall a row's cards are from laptops up (Figma: 394 and 292). */
const ROW_HEIGHTS = {
  tall: "lg:min-h-[394px]",
  short: "lg:min-h-[292px]",
} as const;

/**
 * The surface of a card: `forest` is the brand green with a patterned
 * backdrop and light text, `cream` the warm off-white, `panel` the soft
 * green-grey of product panels; `peach`, `sand`, `mint` and `sage` are the
 * soft tints of the HealthSchedule page's cards.
 */
const CARD_TONES = {
  forest: "bg-primary text-primary-foreground",
  cream: "border border-border bg-accent-subtle text-foreground",
  panel: "border border-border bg-panel text-foreground",
  peach: "bg-tint-peach text-foreground",
  sand: "bg-tint-sand text-foreground",
  mint: "bg-tint-mint text-foreground",
  sage: "bg-tint-sage text-foreground",
} as const;

/**
 * How much of a card's width the words take beside a picture, from laptops
 * up, as Figma sets them: 35 % (a wide card with a wide picture), 40 % and
 * 44 % (a card whose picture is narrow). Keeps titles and descriptions
 * breaking where the design breaks them.
 */
const TEXT_WIDTHS = {
  narrow: "lg:w-[35%]",
  medium: "lg:w-[40%]",
  wide: "lg:w-[44%]",
} as const;

export type MarketingBentoTone = keyof typeof CARD_TONES;

export interface MarketingBentoCard {
  identifier: string;
  title: string;
  description: string;
  tone: MarketingBentoTone;
  /**
   * `text` centres the words on the card. `below` puts the media under the
   * words, `beside` next to them, on laptops and up.
   */
  arrangement: "text" | "below" | "beside";
  /** The words' share of the card beside a picture. Default `medium`. */
  textWidth?: keyof typeof TEXT_WIDTHS;
  /** A picture of the product screen, normally with a quiet tour. */
  media?: ReactNode;
  /**
   * `inset` leaves the media a margin all round. `bleed` runs it off the
   * card's bottom edge (and, beside the words, its right edge) so the card
   * clips it, as Figma shows.
   */
  mediaPlacement?: "inset" | "bleed";
  /** A decorative layer behind the card, such as a patterned photograph. */
  backdrop?: ReactNode;
}

export interface MarketingBentoRow {
  proportions: keyof typeof ROW_PROPORTIONS;
  height: keyof typeof ROW_HEIGHTS;
  cards: readonly MarketingBentoCard[];
}

function BentoCard({
  card,
  descriptionSize,
  stagger = false,
  staggerIndex = 0,
}: {
  card: MarketingBentoCard;
  descriptionSize: "body" | "label";
  stagger?: boolean;
  staggerIndex?: number;
}) {
  const isForest = card.tone === "forest";
  const isBleeding = card.mediaPlacement === "bleed";
  const hasMedia = card.media !== undefined;

  return (
    <li
      style={stagger ? revealStaggerDelay(staggerIndex) : undefined}
      className={cn(
        "relative isolate flex overflow-hidden rounded-card-large p-6",
        CARD_TONES[card.tone],
        card.arrangement === "text" && "flex-col justify-center",
        card.arrangement === "below" && "flex-col gap-6",
        card.arrangement === "beside" &&
          "flex-col gap-6 lg:flex-row lg:items-center lg:gap-4",
        stagger && REVEAL_CHILD_CLASSNAME
      )}
    >
      {card.backdrop !== undefined && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {card.backdrop}
        </div>
      )}
      <div
        className={cn(
          "flex flex-col gap-3",
          card.arrangement === "beside" && [
            "lg:shrink-0",
            TEXT_WIDTHS[card.textWidth ?? "medium"],
          ],
          card.arrangement === "below" && "lg:pt-2"
        )}
      >
        <h3 className="text-subsection font-bold">{card.title}</h3>
        <p
          className={cn(
            "font-normal",
            descriptionSize === "body" ? "text-body" : "text-label",
            isForest ? "text-primary-foreground/85" : "text-muted-foreground"
          )}
        >
          {card.description}
        </p>
      </div>
      {hasMedia && (
        <div
          className={cn(
            "min-w-0",
            card.arrangement === "below" && "mt-auto",
            card.arrangement === "below" && isBleeding && "-mb-6",
            card.arrangement === "beside" && "lg:flex-1",
            card.arrangement === "beside" &&
              isBleeding &&
              "-mb-6 lg:-mr-6 lg:self-end"
          )}
        >
          {card.media}
        </div>
      )}
    </li>
  );
}

/**
 * A bento grid: rows of cards of different widths, each with a title, a
 * short description and, usually, a picture of the product. The rows keep
 * Figma's proportions from laptops up and stack below. The cards are a list
 * so assistive technology announces how many there are.
 */
export function MarketingBentoGrid({
  rows,
  label,
  descriptionSize = "label",
  stagger = false,
  className,
}: {
  rows: readonly MarketingBentoRow[];
  /** `label` is 16 px (DentaFlow's cards); `body` is 18 px (HealthSchedule's). */
  descriptionSize?: "body" | "label";
  /** Names the list of cards for assistive technology. */
  label: string;
  /** Cascade each card in, one after another, as the grid scrolls into view. */
  stagger?: boolean;
  className?: string;
}) {
  let cardIndex = 0;
  const grid = (
    <div
      className={cn("flex flex-col gap-5", className)}
      role="group"
      aria-label={label}
    >
      {rows.map((row) => (
        <ul
          key={row.cards.map((card) => card.identifier).join("-")}
          className={cn(
            "grid grid-cols-1 gap-5",
            ROW_PROPORTIONS[row.proportions],
            ROW_HEIGHTS[row.height]
          )}
        >
          {row.cards.map((card) => (
            <BentoCard
              key={card.identifier}
              card={card}
              descriptionSize={descriptionSize}
              stagger={stagger}
              staggerIndex={cardIndex++}
            />
          ))}
        </ul>
      ))}
    </div>
  );

  if (!stagger) {
    return grid;
  }

  return <MarketingReveal>{grid}</MarketingReveal>;
}
