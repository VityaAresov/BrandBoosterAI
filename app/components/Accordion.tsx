"use client";

import { useId, useState } from "react";
import { Card } from "./Card";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <AccordionRow
          key={item.question}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}

function AccordionRow({ item, isOpen, onToggle }: { item: AccordionItem; isOpen: boolean; onToggle: () => void }) {
  const id = useId();
  const contentId = `${id}-content`;

  return (
    <Card className="overflow-hidden border-black/5">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-base font-semibold"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={onToggle}
      >
        <span>{item.question}</span>
        <ChevronDown
          className={clsx("h-5 w-5 transition-transform", {
            "rotate-180": isOpen
          })}
          aria-hidden
        />
      </button>
      <div
        id={contentId}
        role="region"
        aria-hidden={!isOpen}
        className={clsx("grid transition-[grid-template-rows]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden px-5 pb-5 text-sm leading-relaxed text-black/70">
          {item.answer}
        </div>
      </div>
    </Card>
  );
}
