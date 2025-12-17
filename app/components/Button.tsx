import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import Link from "next/link";
import { type ButtonHTMLAttributes } from "react";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        primary: "bg-accent text-dark shadow-soft hover:translate-y-[-1px] hover:shadow-lg focus-visible:outline-accent",
        secondary: "bg-white/80 text-dark border border-black/5 shadow-soft hover:translate-y-[-1px] hover:shadow-lg focus-visible:outline-accent",
        ghost: "text-dark hover:bg-black/5 focus-visible:outline-accent"
      },
      size: {
        md: "px-5 py-3",
        sm: "px-4 py-2 text-xs"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

type ButtonProps = VariantProps<typeof buttonStyles> &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
    href?: string;
  };

export function Button({ variant, size, className, asChild, href, ...props }: ButtonProps) {
  const Comp = asChild && href ? Link : href ? Link : "button";

  return (
    // @ts-expect-error — Link and button share needed props
    <Comp
      href={href}
      className={clsx(buttonStyles({ variant, size }), className)}
      {...props}
    />
  );
}
