import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import Link, { type LinkProps } from "next/link";
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";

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

type CommonProps = VariantProps<typeof buttonStyles> & {
  className?: string;
};

type AnchorButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string | LinkProps["href"];
  };

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = AnchorButtonProps | NativeButtonProps;

export function Button({ variant, size, className, href, ...props }: ButtonProps) {
  if (href) {
    if (typeof href === "string") {
      return (
        <a
          href={href}
          className={clsx(buttonStyles({ variant, size }), className)}
          {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        />
      );
    }

    return (
      <Link
        href={href}
        className={clsx(buttonStyles({ variant, size }), className)}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      />
    );
  }

  return (
    <button
      className={clsx(buttonStyles({ variant, size }), className)}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    />
  );
}
