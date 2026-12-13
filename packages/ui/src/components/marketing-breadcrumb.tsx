import { cloneElement, type ReactElement, type ReactNode } from "react";
import { PreviousIcon } from "@okrenahealth/icons";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One step of the trail: its name and, for every step but the current page, a link. */
export interface MarketingBreadcrumbItem {
  label: string;
  /** A Next.js `Link`; it receives the label as its content. */
  link?: ReactElement<{ className?: string; children?: ReactNode }>;
}

/**
 * Where the page sits, as a trail such as Home / Solutions / HealthSchedule.
 * The first step carries a back arrow, and the last, the current page, is
 * plain text marked with `aria-current`. `tone="inverse"` is for a dark or
 * photographic field.
 */
export function MarketingBreadcrumb({
  items,
  tone = "default",
  className,
}: {
  items: readonly MarketingBreadcrumbItem[];
  tone?: "default" | "inverse";
  className?: string;
}) {
  const isInverse = tone === "inverse";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1 text-small",
          isInverse ? "text-primary-foreground/85" : "text-muted-foreground"
        )}
      >
        {items.map((item, index) => {
          const isCurrentPage = index === items.length - 1;
          const content = (
            <>
              {index === 0 && (
                <PreviousIcon aria-hidden="true" className="size-4" />
              )}
              {item.label}
            </>
          );

          return (
            <li key={item.label} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.link && !isCurrentPage ? (
                cloneElement(item.link, {
                  className: cn(
                    "inline-flex min-h-6 items-center gap-1.5 rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2",
                    isInverse
                      ? "focus-visible:ring-primary-foreground/70"
                      : "focus-visible:ring-ring",
                    item.link.props.className
                  ),
                  children: content,
                })
              ) : (
                <span
                  aria-current={isCurrentPage ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5",
                    isCurrentPage &&
                      (isInverse
                        ? "font-medium text-primary-foreground"
                        : "font-medium text-foreground")
                  )}
                >
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
