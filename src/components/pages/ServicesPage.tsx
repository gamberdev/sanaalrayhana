import { Arrow, PageHero, QuoteCta, Section, ServiceGlyph } from "@/components/site/Bits";
import { ServiceLink } from "@/components/site/LLink";
import { useT } from "@/components/site/useT";
import { serviceAvailability, services } from "@/content/services";

export function ServicesPage() {
  const { t, tl } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("الخدمات", "Services")}
        title={t("خدمات الدعم والصيانة وإدارة الخدمات التقنية", "IT support, maintenance and services management")}
        description={tl(serviceAvailability)}
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
              <ServiceGlyph icon={s.icon} />
              <h2 className="mt-4 text-xl font-bold text-navy">{tl(s.name)}</h2>
              <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{tl(s.summary)}</p>
              <ServiceLink slug={s.slug} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                {t("تفاصيل الخدمة", "Service details")}
                <Arrow />
              </ServiceLink>
            </article>
          ))}
        </div>
      </Section>
      <QuoteCta />
    </>
  );
}
