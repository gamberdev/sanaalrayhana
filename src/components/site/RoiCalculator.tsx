import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { computeRoi } from "@/lib/roi";

import { useT } from "./useT";

type Field = "hourlyRevenue" | "downtimeHours" | "lostPercent" | "marginPercent" | "subscriptionPrice";

export function RoiCalculator() {
  const { lang, t } = useT();
  const [values, setValues] = useState<Record<Field, string>>({
    hourlyRevenue: "",
    downtimeHours: "",
    lostPercent: "",
    marginPercent: "",
    subscriptionPrice: "1299",
  });
  const num = (f: Field) => Number.parseFloat(values[f]);
  const result = computeRoi({
    hourlyRevenue: num("hourlyRevenue"),
    downtimeHours: num("downtimeHours"),
    lostPercent: num("lostPercent"),
    marginPercent: num("marginPercent"),
    subscriptionPrice: num("subscriptionPrice"),
  });
  const fmt = (n: number, digits = 0) =>
    new Intl.NumberFormat(lang === "ar" ? "ar-SA-u-nu-latn" : "en-SA", { maximumFractionDigits: digits }).format(n);
  const fields: { key: Field; label: string; suffix: string }[] = [
    { key: "hourlyRevenue", label: t("متوسط الإيراد في الساعة", "Average hourly revenue"), suffix: t("ريال", "SAR") },
    { key: "downtimeHours", label: t("ساعات التعطل شهرياً", "Monthly downtime hours"), suffix: t("ساعة", "hours") },
    { key: "lostPercent", label: t("نسبة المبيعات المفقودة نهائياً", "Share of sales permanently lost"), suffix: "%" },
    { key: "marginPercent", label: t("هامش المساهمة", "Contribution margin"), suffix: "%" },
    { key: "subscriptionPrice", label: t("سعر الاشتراك الشهري المقترح", "Proposed monthly subscription price"), suffix: t("ريال", "SAR") },
  ];
  const hasLoss = result.monthlyLoss > 0;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="grid gap-5">
          {fields.map((f) => (
            <div key={f.key} className="grid gap-2">
              <Label htmlFor={`roi-${f.key}`}>{f.label}</Label>
              <div className="flex items-center gap-2">
                <Input
                  id={`roi-${f.key}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  dir="ltr"
                  value={values[f.key]}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                />
                <span className="w-12 shrink-0 text-sm text-muted-foreground">{f.suffix}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col rounded-2xl bg-navy p-6 text-navy-foreground" aria-live="polite">
        <dl className="grid gap-5">
          <div>
            <dt className="text-sm text-navy-muted">{t("الخسارة الشهرية التقديرية", "Estimated monthly loss")}</dt>
            <dd className="text-3xl font-bold" data-testid="roi-monthly">
              <span dir="ltr">{fmt(result.monthlyLoss)}</span> {t("ريال", "SAR")}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-navy-muted">{t("الخسارة السنوية التقديرية", "Estimated annual loss")}</dt>
            <dd className="text-3xl font-bold" data-testid="roi-annual">
              <span dir="ltr">{fmt(result.annualLoss)}</span> {t("ريال", "SAR")}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-navy-muted">{t("ساعات التعطل التي يجب تفاديها شهرياً لتغطية الاشتراك", "Downtime hours to avoid each month to cover the subscription")}</dt>
            <dd className="text-3xl font-bold text-gold" data-testid="roi-breakeven">
              {result.breakEvenHours === null ? "—" : <span dir="ltr">{fmt(result.breakEvenHours, 1)}</span>}
              {result.breakEvenHours === null ? "" : ` ${t("ساعة", "hours")}`}
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-navy-muted">
          {hasLoss
            ? t("الخطوة التالية: اطلب عرض سعر لنراجع معك مصادر التعطل الفعلية.", "Next step: request a quote so we can review your actual sources of downtime.")
            : t("أدخل أرقام منشأتك لعرض التقدير.", "Enter your figures to see the estimate.")}
        </p>
        <p className="mt-4 border-t border-navy-foreground/15 pt-4 text-xs leading-relaxed text-navy-muted">
          {t(
            "هذا تقدير توضيحي مبني على الأرقام التي أدخلتها، وليس ضماناً لتحقيق وفورات.",
            "This is an illustrative estimate based on the figures you entered, not a guarantee of savings.",
          )}
        </p>
      </div>
    </div>
  );
}
