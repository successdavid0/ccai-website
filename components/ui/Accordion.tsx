"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

/**
 * FAQ accordion (PRD 7.1 Radix Accordion; T07). Radix gives us the roving
 * keyboard behaviour and ARIA wiring; we style it to the brand. The panel uses
 * the `.acc-content` height-var keyframes in globals.css — Radix times its
 * unmount off a CSS animation, so a transition alone would not play on close.
 *
 * `type="single" collapsible` matches a typical FAQ: one answer open at a time,
 * and the open one can be closed again.
 */

export interface AccordionItem {
  readonly question: string;
  readonly answer: string;
}

export function FaqAccordion({ items }: { items: readonly AccordionItem[] }) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="max-w-[72ch] divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line)]"
    >
      {items.map((item, i) => (
        <Accordion.Item key={item.question} value={`item-${i}`}>
          <Accordion.Header>
            <Accordion.Trigger
              className="group flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-bold text-[color:var(--color-navy)]"
              data-open-group
            >
              <span>{item.question}</span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.75}
                className="shrink-0 transition-transform duration-[var(--dur-ui)] ease-[var(--ease-out)] group-data-[state=open]:rotate-180"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="acc-content">
            <p className="pb-4 text-[color:var(--color-slate)]">
              {item.answer}
            </p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
