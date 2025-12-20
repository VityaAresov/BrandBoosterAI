"use client";

import clsx from "clsx";
import Link from "next/link";
import type { Route } from "next";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "bg-accent text-slate-900 shadow-soft hover:translate-y-[-1px] hover:shadow-md focus-visible:outline-accent",
  secondary:
    "bg-white text-slate-900 border-slate-200 hover:border-accent hover:text-slate-800 focus-visible:outline-accent",
  ghost: "bg-transparent text-slate-800 hover:bg-white/70 focus-visible:outline-accent",
};

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

type ButtonProps =
  | ({
      as?: "button";
      href?: undefined;
      children: ReactNode;
      className?: string;
      variant?: keyof typeof variants;
      size?: keyof typeof sizes;
    } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({
      as?: "a";
      href: string;
      children: ReactNode;
      className?: string;
      variant?: keyof typeof variants;
      size?: keyof typeof sizes;
    } & AnchorHTMLAttributes<HTMLAnchorElement>);

export function Button({
  as,
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  if (href) {
    const isHash = href.startsWith("#");
    const isInternalRoute = href.startsWith("/");

    if (isInternalRoute) {
      return (
        <Link
          href={href as Route}
          className={clsx(baseStyles, variants[variant], sizes[size], className)}
          {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </Link>
      );
    }

    if (isHash) {
      return (
        <a
          href={href}
          className={clsx(baseStyles, variants[variant], sizes[size], className)}
          {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      );
    }

    return (
      <a
        href={href}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
