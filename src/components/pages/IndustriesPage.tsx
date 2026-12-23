import { Arrow, PageHero, QuoteCta, Section } from "@/components/site/Bits";
import { IndustryLink } from "@/components/site/LLink";
import { useT } from "@/components/site/useT";
import { industries } from "@/content/industries";

export function IndustriesPage() {
  const { t, tl } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("القطاعات", "Industries")}
        title={t("حلول تقنية حسب طبيعة منشأتك", "IT solutions shaped by your type of business")}
        description={t("لكل قطاع مشكلات تشغيلية مختلفة وخدمات تناسبه.", "Each industry has its own operational problems and the services that fit them.")}
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <IndustryLink key={i.slug} slug={i.slug} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card hover:border-primary">
              <h2 className="text-xl font-bold text-navy">{tl(i.name)}</h2>
              <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{tl(i.intro)}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary">
                {t("عرض الحل", "View solution")}
                <Arrow />
              </span>
            </IndustryLink>
          ))}
        </div>
      </Section>
      <QuoteCta />
    </>
  );
}
