import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * A lazily-loaded embedded map of a place. It is a third-party frame: it loads
 * only as it nears the screen, sends only the page's origin as the referrer,
 * and keeps the surface colour while loading. Give it a height through
 * `className` (a fixed height or an aspect class); the frame fills it.
 */
export function MarketingMapEmbed({
  embedSource,
  mapTitle,
  className,
}: {
  /** The map's embed address. */
  embedSource: string;
  /** Accessible name for the map frame, naming the place it shows. */
  mapTitle: string;
  className?: string;
}) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-xl bg-muted", className)}
    >
      <iframe
        src={embedSource}
        title={mapTitle}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
