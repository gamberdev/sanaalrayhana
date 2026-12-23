import { useParams } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Arrow, CheckList, PageHero, QuoteCta, Section } from "@/components/site/Bits";
import { LLink, ServiceLink } from "@/components/site/LLink";
import { useT } from "@/components/site/useT";
import { findIndustry } from "@/content/industries";
import { findService } from "@/content/services";
import { formatSar } from "@/lib/plans";
import { siteConfigQuery } from "@/lib/site-query";

import { NotFoundPage } from "./NotFoundPage";

export function IndustryDetailPage() {
  const { lang, t, tl } = useT();
  const { slug } = useParams({ strict: false });
  const { data } = useSuspenseQuery(siteConfigQuery);
  const i = slug ? findIndustry(slug) : undefined;
  if (!i) return <NotFoundPage />;
  const plan = data.plans.find((p) => p.slug === i.recommendedPlan);
  const card = "rounded-2xl border border-border bg-card p-6";
  return (
    <>
      <PageHero eyebrow={t("القطاعات", "Industries")} title={tl(i.name)} description={tl(i.intro)} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <div className={card}>
            <h2 className="mb-4 font-bold text-navy">{t("مشكلات تشغيلية شائعة", "Common operational problems")}</h2>
            <CheckList items={i.problems.map(tl)} />
          </div>
          <div className={card}>
            <h2 className="mb-4 font-bold text-navy">{t("الفوائد للمنشأة", "Business benefits")}</h2>
            <CheckList items={i.benefits.map(tl)} />
          </div>
          <div className={card}>
            <h2 className="mb-4 font-bold text-navy">{t("الخدمات المناسبة", "Relevant services")}</h2>
            <ul className="space-y-2">
              {i.services.map((sl) => {
                const s = findService(sl);
                if (!s) return null;
                return (
                  <li key={sl}>
                    <ServiceLink slug={sl} className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                      {tl(s.name)}
                      <Arrow />
                    </ServiceLink>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={`${card} border-primary`}>
            <h2 className="mb-2 font-bold text-navy">{t("الباقة المقترحة", "Recommended package")}</h2>
            {plan ? (
              <>
                <p className="text-2xl font-bold text-navy">{lang === "ar" ? plan.nameAr : plan.nameEn}</p>
                {plan.monthlyPriceMinor !== null && (
                  <p className="mt-1 text-muted-foreground">
                    <span dir="ltr">{formatSar(plan.monthlyPriceMinor, lang)}</span> {t("ريال / شهرياً", "SAR / month")}
                  </p>
                )}
              </>
            ) : (
              <p className="text-muted-foreground">{t("تُحدد في عرض السعر.", "Defined in your quotation.")}</p>
            )}
            <LLink to="/packages" className="mt-4 inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
              {t("قارن الباقات", "Compare packages")}
              <Arrow />
            </LLink>
          </div>
        </div>
        <h2 className="mb-6 mt-14 text-2xl font-bold text-navy">{t("مثال على سير الخدمة", "Example service workflow")}</h2>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {i.workflow.map((w, idx) => (
            <li key={w.en} className={card}>
              <span className="text-2xl font-bold text-gold" dir="ltr">{String(idx + 1).padStart(2, "0")}</span>
              <p className="mt-2 text-sm leading-relaxed">{tl(w)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">
          {t("مثال توضيحي لطريقة العمل، وليس دراسة حالة لعميل.", "An illustrative example of how we work, not a customer case study.")}
        </p>
      </Section>
      <QuoteCta />
    </>
  );
}
