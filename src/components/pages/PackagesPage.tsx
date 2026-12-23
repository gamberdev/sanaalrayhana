import { PageHero, QuoteCta, Section } from "@/components/site/Bits";
import { PlansGrid } from "@/components/site/PlansGrid";
import { useT } from "@/components/site/useT";

export function PackagesPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("الباقات", "Packages")}
        title={t("باقات اشتراك شهرية للدعم التقني", "Monthly IT support subscriptions")}
        description={t(
          "اختر الباقة حسب عدد أجهزتك واحتياجك. الأسعار أولية وتُؤكد في عرض السعر، وأي عمل إضافي يتم بموافقتك المسبقة.",
          "Choose a package by your device count and needs. Prices are initial and confirmed in your quotation; any extra work happens only with your prior approval.",
        )}
      />
      <Section>
        <PlansGrid />
      </Section>
      <QuoteCta />
    </>
  );
}
