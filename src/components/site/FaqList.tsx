import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { L } from "@/lib/i18n";

import { useT } from "./useT";

export function FaqList({ items }: { items: { q: L; a: L }[] }) {
  const { tl } = useT();
  return (
    <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-6">
      {items.map((f, i) => (
        <AccordionItem key={f.q.en} value={`q${i}`}>
          <AccordionTrigger className="text-start text-base font-semibold text-navy">{tl(f.q)}</AccordionTrigger>
          <AccordionContent className="leading-relaxed text-muted-foreground">{tl(f.a)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
