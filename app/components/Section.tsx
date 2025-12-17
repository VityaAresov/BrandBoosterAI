import clsx from "clsx";
import { PropsWithChildren } from "react";

interface SectionProps extends PropsWithChildren {
  id?: string;
  className?: string;
  title?: string;
  subtitle?: string;
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={clsx("py-16 sm:py-20", className)}>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
