import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "rounded-xl font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none",
  ].join(" "),
  {
    variants: {
      intent: {
        primary: "bg-red-400 text-white hover:bg-black",
        success: "bg-green-600 text-white",
        danger: "bg-red-600 text-white hover:bg-red-600/90",
      },
      variant: {
        solid: "",
        outline: "border bg-transparent",
        ghost: "bg-black",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-5 text-base",
      },
      block: { true: "w-full", false: "" },
      loading: { true: "pointer-events-none", false: "" },
    },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
