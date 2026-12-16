import {
  cloneElement,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode,
} from "react";
import type { VariantProps as VariantProperties } from "class-variance-authority";
import { buttonVariants } from "@okrenahealth/ui/lib/button-variants";
import { cn } from "@okrenahealth/ui/lib/utilities";

type ActionLinkChildProperties = {
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children?: ReactNode;
};

export type ActionLinkElement = ReactElement<ActionLinkChildProperties>;

type ActionLinkProperties = VariantProperties<typeof buttonVariants> & {
  /**
   * One anchor or link element, such as a Next.js `Link`, with its destination
   * and visible text. It receives the button styling directly.
   */
  children: ActionLinkElement;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Navigation that looks like a button. The rendered element stays the supplied
 * link, keeping its destination and link semantics. Styling is applied to that
 * link directly, so a streamed Next.js link does not pass through Radix Slot's
 * single-child resolution.
 */
function ActionLink({
  children,
  className,
  variant,
  size,
  shape,
  onClick,
}: ActionLinkProperties) {
  const childClickHandler = children.props.onClick;
  const combinedClickHandler: MouseEventHandler<HTMLAnchorElement> | undefined =
    childClickHandler && onClick
      ? (clickEvent) => {
          childClickHandler(clickEvent);
          onClick(clickEvent);
        }
      : (childClickHandler ?? onClick);

  return cloneElement(children, {
    className: cn(
      buttonVariants({ variant, size, shape }),
      className,
      children.props.className
    ),
    onClick: combinedClickHandler,
  });
}

export { ActionLink };
export type { ActionLinkProperties };
