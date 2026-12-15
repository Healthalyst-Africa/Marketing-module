import type { ReactElement, ReactNode } from "react";
import { MarketingArrowLink } from "@okrenahealth/ui/components/marketing-arrow-link";
import { MarketingIconBadge } from "@okrenahealth/ui/components/marketing-icon-badge";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  REVEAL_CHILD_CLASSNAME,
  revealStaggerDelay,
} from "@okrenahealth/ui/components/marketing-reveal-appearance";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One labelled row in a record list. */
export interface MarketingRecord {
  term: string;
  description: ReactNode;
  /** Optional link element whose visible text names where it goes. */
  action?: ReactElement<{ className?: string; children?: ReactNode }>;
  /**
   * Optional illustration from `@okrenahealth/ui/illustrations`, shown at
   * 80 px above the term.
   */
  illustration?: ReactNode;
  /**
   * Optional icon from `@okrenahealth/icons` in a ring to the left of the
   * entry, such as for a contact detail.
   */
  icon?: ReactNode;
}

/**
 * Labelled entries separated by space. Use it instead of a grid of cards when
 * each item is a label, a short explanation and at most one link. Laid out in
 * columns, each entry fills its row so the links line up along the bottom.
 */
export function MarketingRecordList({
  records,
  termVisibility = "visible",
  descriptionSize = "default",
  stagger = false,
  className,
}: {
  records: readonly MarketingRecord[];
  /** `hidden` keeps each term for assistive technology only, as in a plain list of contact lines. */
  termVisibility?: "visible" | "hidden";
  /** `large` sets descriptions in the 18 px body step. */
  descriptionSize?: "default" | "large";
  /** Cascade each entry in, one after another, as the list scrolls into view. */
  stagger?: boolean;
  className?: string;
}) {
  const list = (
    <dl className={cn("flex flex-col gap-7", className)}>
      {records.map((record, recordIndex) => (
        <div
          key={record.term}
          style={stagger ? revealStaggerDelay(recordIndex) : undefined}
          className={cn(
            "relative flex flex-col",
            record.icon && "pl-11",
            stagger && REVEAL_CHILD_CLASSNAME
          )}
        >
          <dt
            className={cn(
              "text-base font-semibold leading-snug text-foreground",
              termVisibility === "hidden" && "sr-only"
            )}
          >
            {record.icon && termVisibility === "visible" && (
              <MarketingIconBadge
                icon={record.icon}
                size="small"
                className="absolute left-0 top-0"
              />
            )}
            {record.illustration && (
              <span aria-hidden="true" className="mb-5 block size-20">
                {record.illustration}
              </span>
            )}
            {record.term}
          </dt>
          <dd
            className={cn(
              "leading-relaxed text-muted-foreground",
              termVisibility === "visible" && "mt-1",
              descriptionSize === "large" ? "text-body" : "text-[15px]"
            )}
          >
            {record.icon && termVisibility === "hidden" && (
              <MarketingIconBadge
                icon={record.icon}
                size="small"
                className="absolute left-0 top-0"
              />
            )}
            {record.description}
          </dd>
          {record.action && (
            <dd className="mt-auto pt-3">
              <MarketingArrowLink link={record.action} />
            </dd>
          )}
        </div>
      ))}
    </dl>
  );

  if (!stagger) {
    return list;
  }

  return <MarketingReveal>{list}</MarketingReveal>;
}
