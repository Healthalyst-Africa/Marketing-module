import { cloneElement, type ReactElement, type ReactNode } from "react";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { LINKED_SURFACE_CLASSES } from "@okrenahealth/ui/components/marketing-surface-card";
import { cn } from "@okrenahealth/ui/lib/utilities";
import { AudienceGridMotion } from "./marketing-audience-grid/audience-grid-motion";

/*
 * White cards, as in Figma, each naming its audience in the colour of its
 * icon. Green, amber and orange are a shade deeper than the icons' lines so
 * every label meets 4.5:1 on white; the others are Figma's colours.
 */
const audienceCardVariants = createClassVariants(
  "flex h-full min-h-44 flex-col items-center justify-center gap-4 rounded-card border border-transparent bg-card p-6 text-center",
  {
    variants: {
      tint: {
        blue: "text-[#2563A6]",
        green: "text-[#317A53]",
        violet: "text-[#7450B5]",
        teal: "text-[#1A7F76]",
        amber: "text-[#94620F]",
        indigo: "text-[#4D5CB5]",
        rose: "text-[#AF427A]",
        slate: "text-[#4C687E]",
        orange: "text-[#A8561F]",
        lime: "text-[#637D2C]",
      },
    },
    defaultVariants: {
      tint: "green",
    },
  }
);

/** The grey card of an audience the product does not focus on. */
const DIMMED_CARD_CLASSES = "bg-muted text-muted-foreground";

export type MarketingAudienceTint = NonNullable<
  VariantProperties<typeof audienceCardVariants>["tint"]
>;

/** One kind of organisation: its icon, its name and a tint. */
export interface MarketingAudience {
  label: string;
  /**
   * Its icon, normally one from
   * `@okrenahealth/ui/illustrations/audience-icons`.
   */
  illustration: ReactNode;
  tint: MarketingAudienceTint;
  /**
   * Shown dimmed on a grey card, for an audience another product serves.
   * Pair it with `hint` so the difference is not left to colour alone.
   */
  dimmed?: boolean;
  /** Read aloud after the name, such as "Served by PharmaDesk". */
  hint?: string;
  /** Optional link, such as a Next.js `Link`; the whole card opens it. */
  link?: ReactElement<{
    className?: string;
    children?: ReactNode;
    "data-audience-card"?: string;
  }>;
}

function AudienceCardContent({ audience }: { audience: MarketingAudience }) {
  return (
    <>
      <span
        aria-hidden="true"
        data-audience-icon=""
        className={cn(
          "size-[4.75rem] [&>svg]:size-full",
          audience.dimmed && "opacity-40 grayscale"
        )}
      >
        {audience.illustration}
      </span>
      <span className="text-balance text-item-title">{audience.label}</span>
      {audience.hint && <span className="sr-only">{audience.hint}</span>}
    </>
  );
}

/**
 * The kinds of organisation a product serves, as white cards in a grid: two
 * columns on phones, three on tablets, five from laptops. Each card carries
 * its icon and its name in the icon's colour. The icons spring in as the
 * grid scrolls into view, and a card's icon lifts on hover and focus (with
 * GSAP); cards with a link also rise. Pass layout classes only.
 */
export function MarketingAudienceGrid({
  audiences,
  className,
}: {
  audiences: readonly MarketingAudience[];
  className?: string;
}) {
  return (
    <AudienceGridMotion
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5",
        className
      )}
    >
      {audiences.map((audience) => (
        <li key={audience.label}>
          {audience.link ? (
            cloneElement(audience.link, {
              "data-audience-card": "",
              className: cn(
                audienceCardVariants({ tint: audience.tint }),
                audience.dimmed && DIMMED_CARD_CLASSES,
                "transition-[box-shadow,transform] duration-200 motion-reduce:transition-none",
                LINKED_SURFACE_CLASSES,
                audience.link.props.className
              ),
              children: <AudienceCardContent audience={audience} />,
            })
          ) : (
            <div
              data-audience-card=""
              className={cn(
                audienceCardVariants({ tint: audience.tint }),
                audience.dimmed && DIMMED_CARD_CLASSES
              )}
            >
              <AudienceCardContent audience={audience} />
            </div>
          )}
        </li>
      ))}
    </AudienceGridMotion>
  );
}
