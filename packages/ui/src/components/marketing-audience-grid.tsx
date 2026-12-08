import { cloneElement, type ReactElement, type ReactNode } from "react";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { LINKED_SURFACE_CLASSES } from "@okrenahealth/ui/components/marketing-surface-card";
import { cn } from "@okrenahealth/ui/lib/utilities";

/*
 * Soft tints, each with a deeper text colour that meets 4.5:1 on it (every
 * pair is 6:1 or better: Tailwind's 50 and 800 steps). The illustration's
 * disc turns white so it reads on the tint.
 */
const audienceCardVariants = createClassVariants(
  "flex h-full min-h-44 flex-col items-center justify-center gap-4 rounded-card border border-transparent p-6 text-center [--illustration-base:#FFFFFF]",
  {
    variants: {
      tint: {
        blue: "bg-sky-50 text-sky-800",
        green: "bg-emerald-50 text-emerald-800",
        violet: "bg-violet-50 text-violet-800",
        teal: "bg-teal-50 text-teal-800",
        amber: "bg-amber-50 text-amber-800",
        indigo: "bg-indigo-50 text-indigo-800",
        rose: "bg-rose-50 text-rose-800",
        slate: "bg-slate-100 text-slate-800",
        orange: "bg-orange-50 text-orange-800",
        lime: "bg-lime-50 text-lime-800",
      },
    },
    defaultVariants: {
      tint: "green",
    },
  }
);

export type MarketingAudienceTint = NonNullable<
  VariantProperties<typeof audienceCardVariants>["tint"]
>;

/** One kind of organisation: its illustration, its name and a tint. */
export interface MarketingAudience {
  label: string;
  /** An illustration from `@okrenahealth/ui/illustrations`. */
  illustration: ReactNode;
  tint: MarketingAudienceTint;
  /** Optional link, such as a Next.js `Link`; the whole card opens it. */
  link?: ReactElement<{ className?: string; children?: ReactNode }>;
}

function AudienceCardContent({ audience }: { audience: MarketingAudience }) {
  return (
    <>
      <span aria-hidden="true" className="size-20 [&>svg]:size-full">
        {audience.illustration}
      </span>
      <span className="text-balance text-item-title">{audience.label}</span>
    </>
  );
}

/**
 * The kinds of organisation a product serves, as tinted cards in a grid: two
 * columns on phones, three on tablets, five from laptops. Each card carries
 * its illustration in the site's line style and its name in a deeper shade of
 * the tint. Cards with a link lift on hover and focus. Pass layout classes
 * only.
 */
export function MarketingAudienceGrid({
  audiences,
  className,
}: {
  audiences: readonly MarketingAudience[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5",
        className
      )}
    >
      {audiences.map((audience) => (
        <li key={audience.label}>
          {audience.link ? (
            cloneElement(audience.link, {
              className: cn(
                audienceCardVariants({ tint: audience.tint }),
                "transition-[box-shadow,transform] duration-200 motion-reduce:transition-none",
                LINKED_SURFACE_CLASSES,
                audience.link.props.className
              ),
              children: <AudienceCardContent audience={audience} />,
            })
          ) : (
            <div className={audienceCardVariants({ tint: audience.tint })}>
              <AudienceCardContent audience={audience} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
