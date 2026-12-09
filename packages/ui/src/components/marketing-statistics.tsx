import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { CountingFigure } from "./marketing-statistics/counting-figure";

/**
 * A row of headline figures, each a large value over a short description:
 * two columns on phones, four from large screens. Each figure counts up the
 * first time it scrolls into view. `label` names the section
 * for assistive technology, since it has no visible heading.
 */
export function MarketingStatistics({
  label,
  statistics,
}: {
  label: string;
  statistics: readonly { value: string; description: string }[];
}) {
  return (
    <MarketingSection aria-label={label} className="pb-4 pt-12 md:pt-16">
      <MarketingContainer>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {statistics.map((statistic, statisticIndex) => (
            <div key={statistic.description} className="flex flex-col">
              <dt className="order-last mt-2 max-w-[22ch] text-[15px] leading-snug text-muted-foreground">
                {statistic.description}
              </dt>
              <dd className="font-numeric text-[40px] font-medium leading-none tracking-[-0.04em] text-primary md:text-[56px]">
                <CountingFigure
                  value={statistic.value}
                  order={statisticIndex}
                />
              </dd>
            </div>
          ))}
        </dl>
      </MarketingContainer>
    </MarketingSection>
  );
}
