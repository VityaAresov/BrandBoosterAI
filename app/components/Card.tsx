import clsx from "clsx";
import { PropsWithChildren } from "react";

interface CardProps extends PropsWithChildren {
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export function Card({ children, className, as: Component = "div" }: CardProps) {
  return (
    <Component
      className={clsx(
        "rounded-2xl border border-black/5 bg-white/80 shadow-soft backdrop-blur-sm",
        className
      )}
    >
      {children}
    </Component>
  );
}
