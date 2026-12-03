import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { cn } from "@okrenahealth/ui/lib/utilities";

const brandWordmarkVariants = createClassVariants(
  "inline-block font-serif font-normal leading-none tracking-[-0.02em]",
  {
    variants: {
      size: {
        default: "text-xl md:text-2xl",
        large: "text-3xl md:text-4xl",
      },
      layout: {
        // One line, for headers and footers.
        inline: "whitespace-nowrap",
        // One word per line, centred, for square spaces such as a hub.
        stacked: "w-min text-center leading-[1.05]",
      },
    },
    defaultVariants: {
      size: "default",
      layout: "inline",
    },
  }
);

export type BrandWordmarkProperties = VariantProperties<
  typeof brandWordmarkVariants
> & {
  /** The brand name, set as real text in the heading font. */
  name: string;
  className?: string;
};

/**
 * A text wordmark: the brand name set in the heading font. It takes its
 * colour from the surrounding text, so it reads on light and brand-coloured
 * surfaces alike. Pass layout classes only; choose appearance with `size`
 * and `layout`.
 */
export function BrandWordmark({
  name,
  size,
  layout,
  className,
}: BrandWordmarkProperties) {
  return (
    <span className={cn(brandWordmarkVariants({ size, layout }), className)}>
      {name}
    </span>
  );
}
