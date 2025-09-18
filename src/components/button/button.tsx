import * as React from "react";
import { twMerge } from "tailwind-merge";
import { buttonVariants, type ButtonVariantProps } from "./button.variants";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariantProps;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, loading, ...variants }, ref) => {
    const classes = buttonVariants({ ...variants, loading });
    return (
      <button
        ref={ref}
        className={twMerge(classes, className)}
        aria-busy={loading || undefined}
        disabled={loading || variants.disabled}
        type="button"
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export default Button;
