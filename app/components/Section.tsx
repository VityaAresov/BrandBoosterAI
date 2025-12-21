import clsx from "clsx";
import type { ReactNode } from "react";

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={clsx("py-16 md:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 md:mb-12 flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent/80">{subtitle ?? ""}</p>
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
