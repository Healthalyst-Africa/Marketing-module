import { CapabilityIcon } from "@okrenahealth/icons";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * Short phrases, each after a green tick in a disc, such as a product's key
 * features or what joining gives you. Pass layout classes only.
 */
export function MarketingCheckList({
  items,
  label,
  className,
}: {
  items: readonly string[];
  /** Names the list for assistive technology when no heading does. */
  label?: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn("grid gap-2.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-body text-copy">
          <span
            aria-hidden="true"
            className="mt-[0.2em] grid size-5 shrink-0 place-content-center rounded-full bg-success text-white"
          >
            <CapabilityIcon className="size-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
