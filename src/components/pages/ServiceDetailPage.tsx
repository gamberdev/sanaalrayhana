import { useParams } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { CheckList, PageHero, QuoteCta, Section } from "@/components/site/Bits";
import { FaqList } from "@/components/site/FaqList";
import { LLink } from "@/components/site/LLink";
import { useT } from "@/components/site/useT";
import { findService, serviceAvailability } from "@/content/services";
import { siteConfigQuery } from "@/lib/site-query";

import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage() {
  const { lang, t, tl } = useT();
  const { slug } = useParams({ strict: false });
  const { data } = useSuspenseQuery(siteConfigQuery);
  const s = slug ? findService(slug) : undefined;
  if (!s) return <NotFoundPage />;
  const related = data.plans.filter((p) => s.relatedPlans.includes(p.slug));
  const card = "rounded-2xl border border-border bg-card p-6";
  return (
    <>
      <PageHero eyebrow={t("الخدمات", "Services")} title={tl(s.name)} description={tl(s.summary)} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <div className={card}>
            <h2 className="mb-2 font-bold text-navy">{t("المشكلة", "The problem")}</h2>
            <p className="leading-relaxed text-muted-foreground">{tl(s.problem)}</p>
          </div>
          <div className={card}>
            <h2 className="mb-2 font-bold text-navy">{t("الأثر على العمل", "Business impact")}</h2>
            <p className="leading-relaxed text-muted-foreground">{tl(s.impact)}</p>
          </div>
          <div className={card}>
            <h2 className="mb-4 font-bold text-navy">{t("نطاق العمل", "Scope of work")}</h2>
            <CheckList items={s.scope.map(tl)} />
          </div>
          <div className={card}>
            <h2 className="mb-4 font-bold text-navy">{t("المخرجات", "Deliverables")}</h2>
            <CheckList items={s.deliverables.map(tl)} />
          </div>
          <div className={card}>
            <h2 className="mb-4 font-bold text-navy">{t("غير مشمول", "Exclusions")}</h2>
            <CheckList items={s.exclusions.map(tl)} />
          </div>
          <div className={card}>
            <h2 className="mb-2 font-bold text-navy">{t("توفر الخدمة", "Service availability")}</h2>
            <p className="leading-relaxed text-muted-foreground">{tl(serviceAvailability)}</p>
            {related.length > 0 && (
              <>
                <h2 className="mb-2 mt-6 font-bold text-navy">{t("الباقات المرتبطة", "Related packages")}</h2>
                <ul className="flex flex-wrap gap-2">
                  {related.map((p) => (
                    <li key={p.slug}>
                      <LLink to="/packages" className="inline-block rounded-full border border-border px-4 py-1.5 text-sm font-medium text-navy hover:border-primary">
                        {lang === "ar" ? p.nameAr : p.nameEn}
                      </LLink>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
        <h2 className="mb-5 mt-14 text-2xl font-bold text-navy">{t("أسئلة شائعة", "Frequently asked questions")}</h2>
        <FaqList items={s.faq} />
      </Section>
      <QuoteCta title={t(`اطلب عرض سعر لخدمة ${s.name.ar}`, `Request a quote for ${s.name.en}`)} />
    </>
  );
}
