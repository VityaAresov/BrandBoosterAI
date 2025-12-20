"use client";

import { useState } from "react";
import clsx from "clsx";

const icon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className="h-5 w-5"
    aria-hidden
  >
    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = item.id === openId;
        return (
          <div key={item.id} className="card-surface p-4 md:p-5">
            <button
              className="flex w-full items-center justify-between text-left text-lg font-semibold"
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <span className={clsx("transition-transform", isOpen ? "rotate-180" : "rotate-0")}>{icon}</span>
            </button>
            <div
              id={`${item.id}-panel`}
              role="region"
              aria-hidden={!isOpen}
              className={clsx(
                "mt-3 text-slate-600 transition-[max-height,opacity] duration-200",
                isOpen ? "opacity-100" : "max-h-0 overflow-hidden opacity-0"
              )}
            >
              <p className="pt-2 leading-relaxed">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
