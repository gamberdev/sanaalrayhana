import { useSuspenseQuery } from "@tanstack/react-query";
import { MessageCircle } from "lucide-react";

import { Arrow, QuoteCta, Section, SectionHeading, ServiceGlyph } from "@/components/site/Bits";
import { FaqList } from "@/components/site/FaqList";
import { HeroArt } from "@/components/site/HeroArt";
import { IndustryLink, LLink, ServiceLink } from "@/components/site/LLink";
import { PlansGrid } from "@/components/site/PlansGrid";
import { RoiCalculator } from "@/components/site/RoiCalculator";
import { useT } from "@/components/site/useT";
import { Button } from "@/components/ui/button";
import { faqs, founder, howItWorks, painPoints, whyUs } from "@/content/general";
import { industries } from "@/content/industries";
import { findService, services } from "@/content/services";
import { siteConfigQuery } from "@/lib/site-query";

export function HomePage() {
  const { t, tl } = useT();
  const { data } = useSuspenseQuery(siteConfigQuery);
  const whatsapp = data.business.whatsapp;
  return (
    <>
      <section className="overflow-hidden bg-navy text-navy-foreground">
        <div className="container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-rise">
            <p className="mb-4 text-sm font-semibold text-gold">
              {t("الدعم والصيانة وإدارة تقنية المعلومات", "IT support, maintenance and management")}
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl md:leading-[1.15]">
              {t("تقنيتك تعمل، وأعمالك تستمر", "Reliable IT. Continuous Business.")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-muted">
              {t(
                "نقدم خدمات الدعم والصيانة وإدارة تقنية المعلومات للمنشآت الصغيرة والمتوسطة، باشتراكات مرنة تساعد على تقليل التعطل وتحسين استمرارية الأعمال.",
                "Managed IT support, maintenance and technology services for Saudi businesses, with flexible subscriptions and clear service reporting.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90">
                <LLink to="/request-quote">
                  {t("اطلب عرض سعر", "Request a quote")}
                  <Arrow />
                </LLink>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
                <LLink to="/packages">{t("استعرض الباقات", "View packages")}</LLink>
              </Button>
              {whatsapp && (
                <Button asChild size="lg" variant="ghost" className="text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
                  <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="size-4" aria-hidden="true" />
                    {t("تحدث معنا عبر واتساب", "Chat on WhatsApp")}
                  </a>
                </Button>
              )}
            </div>
          </div>
          <HeroArt className="mx-auto w-full max-w-md lg:max-w-none" />
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow={t("المشكلات التي نعالجها", "Problems we address")}
          title={t("تعطل التقنية يوقف العمل", "When technology stops, work stops")}
          description={t("لكل مشكلة أثر على العمل، وخدمة مقترحة، ومخرج واضح.", "Each problem has a business impact, a proposed service and a clear deliverable.")}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {painPoints.map((p) => {
            const s = findService(p.service);
            return (
              <article key={p.problem.en} className="flex flex-col rounded-xl border border-border bg-card p-5">
                <h3 className="font-bold text-navy">{tl(p.problem)}</h3>
                <dl className="mt-3 flex-1 space-y-2 text-sm">
                  <div>
                    <dt className="inline font-medium text-muted-foreground">{t("الأثر: ", "Impact: ")}</dt>
                    <dd className="inline">{tl(p.impact)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-muted-foreground">{t("المخرج: ", "Deliverable: ")}</dt>
                    <dd className="inline">{tl(p.deliverable)}</dd>
                  </div>
                </dl>
                {s && (
                  <ServiceLink slug={s.slug} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    {tl(s.name)}
                    <Arrow />
                  </ServiceLink>
                )}
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading eyebrow={t("خدماتنا", "Our services")} title={t("خدمات ضمن نشاطنا المرخص", "Services within our licensed activities")} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceLink key={s.slug} slug={s.slug} className="group flex flex-col rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary">
              <ServiceGlyph icon={s.icon} />
              <h3 className="mt-4 text-lg font-bold text-navy">{tl(s.name)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tl(s.summary)}</p>
            </ServiceLink>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t("حسب القطاع", "By industry")} title={t("حلول تناسب طبيعة عملك", "Solutions that fit how you work")} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i) => (
            <IndustryLink key={i.slug} slug={i.slug} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 font-semibold text-navy hover:border-primary">
              {tl(i.name)}
              <Arrow />
            </IndustryLink>
          ))}
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading
          eyebrow={t("الباقات الشهرية", "Monthly packages")}
          title={t("اشتراكات بحدود واضحة", "Subscriptions with clear limits")}
          description={t("أسعار أولية بالريال السعودي، وتُؤكد في عرض السعر.", "Initial prices in Saudi riyals, confirmed in your quotation.")}
        />
        <PlansGrid />
      </Section>

      <Section>
        <SectionHeading eyebrow={t("لماذا سنا الريحانة", "Why Sana Alrayhana")} title={t("وضوح في النطاق والتقارير", "Clarity in scope and reporting")} />
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <div key={w.title.en} className="border-s-2 border-gold ps-5">
              <h3 className="font-bold text-navy">{tl(w.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tl(w.text)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="card">
        <SectionHeading eyebrow={t("كيف تعمل الخدمة", "How it works")} title={t("أربع خطوات للبدء", "Four steps to get started")} />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((h, i) => (
            <li key={h.title.en}>
              <span className="text-4xl font-bold text-gold" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-bold text-navy">{tl(h.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tl(h.text)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading
          eyebrow={t("حاسبة تكلفة التعطل", "Downtime cost calculator")}
          title={t("كم يكلفك التعطل التقني؟", "What does IT downtime cost you?")}
        />
        <RoiCalculator />
      </Section>

      <Section tone="card">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold text-primary">{tl(founder.role)}</p>
            <h2 className="text-3xl font-bold text-navy">{tl(founder.name)}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{tl(founder.summary)}</p>
            <LLink to="/founder" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              {t("الملف المهني", "Professional profile")}
              <Arrow />
            </LLink>
          </div>
          <ul className="flex flex-wrap gap-3">
            {founder.pillars.map((p) => (
              <li key={p.en} className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-navy">
                {tl(p)}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t("الأسئلة الشائعة", "FAQ")} title={t("إجابات واضحة قبل أن تشترك", "Clear answers before you subscribe")} />
        <FaqList items={faqs.slice(0, 5)} />
        <LLink to="/faq" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
          {t("كل الأسئلة", "All questions")}
          <Arrow />
        </LLink>
      </Section>

      <QuoteCta />
    </>
  );
}
