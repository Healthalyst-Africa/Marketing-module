import { CapabilityIcon } from "@okrenahealth/icons";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * Short phrases, each after a green tick in a disc, such as a product's key
 * features or what joining gives you. `size="small"` sets them in the
 * small text step with a smaller disc. Pass layout classes only.
 */
export function MarketingCheckList({
  items,
  label,
  size = "default",
  className,
}: {
  items: readonly string[];
  /** Names the list for assistive technology when no heading does. */
  label?: string;
  /** `default`: body text. `medium`: the 16 px label step. `small`: the small step, for dense cards. */
  size?: "default" | "medium" | "small";
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn("grid gap-2.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex items-start gap-3 text-copy",
            size === "small" && "gap-2.5 text-small",
            size === "medium" && "text-label font-normal",
            size === "default" && "text-body"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "mt-[0.2em] grid shrink-0 place-content-center rounded-full bg-success text-white",
              size === "small" ? "size-4" : "size-5"
            )}
          >
            <CapabilityIcon
              className={size === "small" ? "size-2.5" : "size-3"}
              strokeWidth={3}
            />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
