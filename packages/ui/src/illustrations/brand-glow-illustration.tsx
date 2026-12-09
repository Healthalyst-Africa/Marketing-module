import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * Soft light for a dark brand panel: a mint glow at the centre, gold light
 * rising from the top left and mint from the bottom right, so a large dark
 * field has depth without competing with its content. Fills its positioned
 * parent; decorative and hidden from assistive technology.
 */
export function BrandGlowIllustration({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        "bg-[radial-gradient(ellipse_45%_55%_at_50%_62%,rgb(var(--brand-mint)/0.11),transparent_70%),radial-gradient(ellipse_40%_45%_at_0%_0%,hsl(var(--accent)/0.12),transparent_70%),radial-gradient(ellipse_40%_50%_at_100%_100%,rgb(var(--brand-mint)/0.08),transparent_70%)]",
        className
      )}
    />
  );
}
