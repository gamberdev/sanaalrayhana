import { ArrowRight, Headset, KeyRound, Printer, ShieldCheck, Store, Workflow, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { ServiceIcon } from "@/content/services";

import { LLink } from "./LLink";
import { useT } from "./useT";

const icons: Record<ServiceIcon, LucideIcon> = {
  headset: Headset,
  printer: Printer,
  pos: Store,
  workflow: Workflow,
  shield: ShieldCheck,
  key: KeyRound,
};

export function ServiceGlyph({ icon }: { icon: ServiceIcon }) {
  const Icon = icons[icon];
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}

export function Arrow() {
  return <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />;
}

export function PageHero({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="container-site py-14 md:py-20">
        {eyebrow && <p className="mb-3 text-sm font-semibold text-gold">{eyebrow}</p>}
        <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl md:leading-tight">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-muted">{description}</p>}
      </div>
    </section>
  );
}

export function Section({ children, tone = "plain", id }: { children: ReactNode; tone?: "plain" | "card"; id?: string }) {
  return (
    <section {...(id ? { id } : {})} className={tone === "card" ? "border-y border-border bg-card" : ""}>
      <div className="container-site py-14 md:py-20">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && (
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-snug text-navy md:text-3xl">{title}</h2>
      {description && <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}

export function QuoteCta({ title, text }: { title?: string; text?: string }) {
  const { t } = useT();
  return (
    <section className="container-site pb-16 md:pb-24">
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-navy p-8 text-navy-foreground md:flex-row md:items-center md:justify-between md:p-12">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title ?? t("جاهز لتنظيم الدعم التقني في منشأتك؟", "Ready to put your IT support in order?")}</h2>
          <p className="mt-2 max-w-xl text-navy-muted">
            {text ?? t("أخبرنا عن احتياجك وسنقترح الباقة المناسبة.", "Tell us what you need and we will recommend the right package.")}
          </p>
        </div>
        <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90">
          <LLink to="/request-quote">
            {t("اطلب عرض سعر", "Request a quote")}
            <Arrow />
          </LLink>
        </Button>
      </div>
    </section>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((x) => (
        <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}
