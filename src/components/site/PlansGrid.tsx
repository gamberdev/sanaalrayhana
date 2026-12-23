import { useSuspenseQuery } from "@tanstack/react-query";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatSar } from "@/lib/plans";
import { siteConfigQuery } from "@/lib/site-query";

import { LLink } from "./LLink";
import { useT } from "./useT";

export function PlansGrid() {
  const { lang, t } = useT();
  const { data } = useSuspenseQuery(siteConfigQuery);
  if (data.plans.length === 0) {
    return (
      <p className="rounded-xl border border-border bg-card p-6 text-muted-foreground">
        {t("تفاصيل الباقات غير متاحة حالياً. اطلب عرض سعر وسنرسل لك التفاصيل.", "Package details are unavailable right now. Request a quote and we will send you the details.")}
      </p>
    );
  }
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {data.plans.map((p) => (
          <article
            key={p.slug}
            data-testid={`plan-${p.slug}`}
            className={`flex flex-col rounded-2xl border bg-card p-6 shadow-card ${p.isFeatured ? "border-primary ring-1 ring-primary" : "border-border"}`}
          >
            {p.isFeatured && (
              <span className="mb-3 w-fit rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">
                {t("الأكثر ملاءمة للمنشآت النامية", "Suited to growing businesses")}
              </span>
            )}
            <h3 className="text-xl font-bold text-navy">{lang === "ar" ? p.nameAr : p.nameEn}</h3>
            <p className="mt-1 min-h-10 text-sm text-muted-foreground">{lang === "ar" ? p.descriptionAr : p.descriptionEn}</p>
            <div className="my-5 border-y border-border py-4">
              {p.monthlyPriceMinor !== null ? (
                <p className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-navy" dir="ltr">{formatSar(p.monthlyPriceMinor, lang)}</span>
                  <span className="text-sm text-muted-foreground">{t("ريال / شهرياً", "SAR / month")}</span>
                </p>
              ) : (
                <p className="text-2xl font-bold text-navy">{t("حسب عرض السعر", "By quotation")}</p>
              )}
            </div>
            <ul className="mb-6 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <li key={f.en} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{lang === "ar" ? f.ar : f.en}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant={p.isFeatured ? "default" : "outline"}>
              <LLink to="/request-quote">{t("اطلب عرض سعر", "Request a quote")}</LLink>
            </Button>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        {t(
          "أهداف الاستجابة الأولى تُحتسب في ساعات العمل وتختلف عن وقت الحل. الأجهزة وقطع الغيار وتراخيص الأطراف الثالثة والأعمال خارج النطاق غير مشمولة ما لم تُذكر صراحة في الاتفاقية.",
          "First response targets are measured in business hours and differ from resolution time. Hardware, spare parts, third-party licenses and out-of-scope work are excluded unless explicitly included in the agreement.",
        )}
      </p>
    </div>
  );
}
