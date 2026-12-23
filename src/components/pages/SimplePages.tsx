import { useSuspenseQuery } from "@tanstack/react-query";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Arrow, CheckList, PageHero, QuoteCta, Section } from "@/components/site/Bits";
import { ContactForm } from "@/components/site/ContactForm";
import { FaqList } from "@/components/site/FaqList";
import { LLink } from "@/components/site/LLink";
import { QuoteWizard } from "@/components/site/QuoteWizard";
import { RoiCalculator } from "@/components/site/RoiCalculator";
import { useT } from "@/components/site/useT";
import { cities, experience, faqs, licensedActivities, whyUs } from "@/content/general";
import { legalDraftNotice, legalPages, type LegalSlug } from "@/content/legal";
import { siteConfigQuery } from "@/lib/site-query";

export function RequestQuotePage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("عرض سعر", "Quotation")}
        title={t("اطلب عرض سعر", "Request a quotation")}
        description={t(
          "أربع خطوات قصيرة، ثم نقترح عليك الباقة المناسبة.",
          "Four short steps, then we suggest the right package for you.",
        )}
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <QuoteWizard />
        </div>
      </Section>
    </>
  );
}

export function RoiPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("حاسبة تكلفة التعطل", "Downtime cost calculator")}
        title={t(
          "قدّر تكلفة التعطل التقني على منشأتك",
          "Estimate what IT downtime costs your business",
        )}
        description={t(
          "الخسارة التقديرية = الإيراد في الساعة × ساعات التعطل × نسبة المبيعات المفقودة × هامش المساهمة.",
          "Estimated loss = hourly revenue × downtime hours × share of sales lost × contribution margin.",
        )}
      />
      <Section>
        <RoiCalculator />
      </Section>
      <QuoteCta />
    </>
  );
}

export function AboutPage() {
  const { t, tl } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("من نحن", "About")}
        title={t("مؤسسة سنا الريحانة", "Sana Alrayhana")}
        description={t(
          "مؤسسة سعودية تقدم خدمات الدعم والصيانة التقنية وإدارة الخدمات التقنية للمنشآت الصغيرة والمتوسطة، بدءاً من المنطقة الشرقية.",
          "A Saudi establishment providing technical support, maintenance and IT services management for small and medium businesses, starting in the Eastern Province.",
        )}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 text-2xl font-bold text-navy">
              {t("أنشطتنا المرخصة", "Our licensed activities")}
            </h2>
            <ul className="space-y-3">
              {licensedActivities.map((a) => (
                <li
                  key={a.code}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
                >
                  <span
                    className="rounded-md bg-accent px-3 py-1 text-sm font-bold text-primary"
                    dir="ltr"
                  >
                    {a.code}
                  </span>
                  <span className="font-medium">{tl(a.name)}</span>
                </li>
              ))}
            </ul>
            <h2 className="mb-4 mt-10 text-2xl font-bold text-navy">
              {t("مناطق الخدمة", "Service area")}
            </h2>
            <CheckList items={cities.filter((c) => c.eastern).map((c) => tl(c.name))} />
            <p className="mt-4 text-sm text-muted-foreground">
              {t(
                "التوسع إلى بقية مناطق المملكة حسب توفر الخدمة.",
                "Expansion to other regions of the Kingdom is subject to service availability.",
              )}
            </p>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-bold text-navy">
              {t("طريقتنا في العمل", "How we work")}
            </h2>
            <div className="space-y-6">
              {whyUs.map((w) => (
                <div key={w.title.en} className="border-s-2 border-gold ps-5">
                  <h3 className="font-bold text-navy">{tl(w.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{tl(w.text)}</p>
                </div>
              ))}
            </div>
            <LLink
              to="/experience"
              className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              {t("خبرة المؤسسة", "Our experience")}
              <Arrow />
            </LLink>
          </div>
        </div>
      </Section>
      <QuoteCta />
    </>
  );
}

export function ExperiencePage() {
  const { t, tl } = useT();
  return (
    <>
      <PageHero
        eyebrow={tl(experience.eyebrow)}
        title={tl(experience.title)}
        description={tl(experience.summary)}
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-loose">{tl(experience.bio)}</p>
          <h2 className="mb-5 mt-10 text-xl font-bold text-navy">
            {t("كيف تنعكس هذه الخبرة على خدمتك", "How this experience shows in your service")}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {experience.reflection.map((r) => (
              <div key={r.title.en} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-bold text-navy">{tl(r.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tl(r.text)}</p>
              </div>
            ))}
          </div>
          <h2 className="mb-4 mt-10 text-xl font-bold text-navy">
            {t("مجالات الخبرة", "Areas of experience")}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {experience.pillars.map((p) => (
              <li
                key={p.en}
                className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-navy"
              >
                {tl(p)}
              </li>
            ))}
          </ul>
          <p className="mt-10 border-t border-border pt-5 text-sm text-muted-foreground">
            {tl(experience.note)}
          </p>
        </div>
      </Section>
      <QuoteCta />
    </>
  );
}

export function FaqPage() {
  const { t } = useT();
  return (
    <>
      <PageHero
        eyebrow={t("الأسئلة الشائعة", "FAQ")}
        title={t("الأسئلة الشائعة", "Frequently asked questions")}
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <FaqList items={faqs} />
        </div>
      </Section>
      <QuoteCta />
    </>
  );
}

export function ContactPage() {
  const { lang, t } = useT();
  const { data } = useSuspenseQuery(siteConfigQuery);
  const b = data.business;
  const city = lang === "ar" ? b.cityAr : b.cityEn;
  const address = lang === "ar" ? b.addressAr : b.addressEn;
  const hours = lang === "ar" ? b.workingHoursAr : b.workingHoursEn;
  const row = "flex items-start gap-3";
  return (
    <>
      <PageHero
        eyebrow={t("تواصل معنا", "Contact")}
        title={t("نسعد بتواصلك", "We would like to hear from you")}
        description={t(
          "أرسل رسالتك وسنرد عليك. لطلب عرض سعر استخدم نموذج عرض السعر.",
          "Send us a message and we will reply. For a quotation, use the quotation form.",
        )}
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <ContactForm />
          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-5 text-lg font-bold text-navy">
              {t("بيانات المنشأة", "Business information")}
            </h2>
            <ul className="space-y-4 text-sm">
              <li className={row}>
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {[address, city, t("المملكة العربية السعودية", "Saudi Arabia")]
                    .filter(Boolean)
                    .join(t("، ", ", "))}
                </span>
              </li>
              {b.phone && (
                <li className={row}>
                  <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <a href={`tel:${b.phone}`} dir="ltr" className="hover:underline">
                    {b.phone}
                  </a>
                </li>
              )}
              {b.whatsapp && (
                <li className={row}>
                  <MessageCircle
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <a
                    href={`https://wa.me/${b.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {t("واتساب", "WhatsApp")}
                  </a>
                </li>
              )}
              {b.email && (
                <li className={row}>
                  <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <a href={`mailto:${b.email}`} dir="ltr" className="hover:underline">
                    {b.email}
                  </a>
                </li>
              )}
              {hours && (
                <li className={row}>
                  <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{hours}</span>
                </li>
              )}
            </ul>
            <LLink
              to="/request-quote"
              className="mt-6 inline-block font-semibold text-primary hover:underline"
            >
              {t("اطلب عرض سعر", "Request a quote")}
            </LLink>
          </aside>
        </div>
      </Section>
    </>
  );
}

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const { t, tl } = useT();
  const page = legalPages[slug];
  return (
    <>
      <PageHero eyebrow={t("السياسات", "Policies")} title={tl(page.title)} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <p
            role="note"
            className="mb-8 rounded-lg border border-gold bg-gold/15 p-4 text-sm font-medium text-navy"
          >
            {tl(legalDraftNotice)}
          </p>
          <div className="space-y-8">
            {page.sections.map((s) => (
              <section key={s.h.en}>
                <h2 className="mb-2 text-xl font-bold text-navy">{tl(s.h)}</h2>
                <p className="leading-loose text-foreground/90">{tl(s.p)}</p>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}

export function VerificationPage() {
  const { lang, t } = useT();
  const { data } = useSuspenseQuery(siteConfigQuery);
  const cert = data.certificate;
  const b = data.business;
  return (
    <>
      <PageHero
        eyebrow={t("التوثيق", "Verification")}
        title={t("توثيق التجارة الإلكترونية", "E-commerce Verification")}
        description={t(
          "حالة توثيق هذا الموقع لدى المركز السعودي للأعمال.",
          "The status of this website's verification with the Saudi Business Center.",
        )}
      />
      <Section>
        <div className="mx-auto max-w-3xl space-y-6">
          <div
            className="rounded-2xl border border-border bg-card p-6"
            data-testid="verification-status"
          >
            {cert ? (
              <>
                <h2 className="text-xl font-bold text-navy">
                  {cert.expired
                    ? t("شهادة التوثيق منتهية", "The verification certificate has expired")
                    : t("الموقع موثق", "This website is verified")}
                </h2>
                {cert.number && (
                  <p className="mt-2 text-muted-foreground">
                    {t("رقم الشهادة: ", "Certificate number: ")}
                    <span dir="ltr">{cert.number}</span>
                  </p>
                )}
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block font-semibold text-primary underline underline-offset-4"
                >
                  {t("عرض الشهادة الرسمية", "View the official certificate")}
                </a>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-navy">
                  {t("لم يصدر التوثيق بعد", "Verification has not been issued yet")}
                </h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {t(
                    "لم تُسجل شهادة توثيق رسمية لهذا الموقع حتى الآن. سيظهر رابط الشهادة هنا وفي أسفل الموقع بعد صدورها رسمياً.",
                    "No official verification certificate has been recorded for this website yet. The certificate link will appear here and in the footer once it is officially issued.",
                  )}
                </p>
              </>
            )}
          </div>
          <dl className="grid gap-4 rounded-2xl border border-border bg-card p-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">{t("اسم المنشأة", "Business name")}</dt>
              <dd className="font-medium">{lang === "ar" ? b.legalNameAr : b.nameEn}</dd>
            </div>
            {b.registrationNumber && (
              <div>
                <dt className="text-muted-foreground">
                  {b.registrationLabelConfirmed
                    ? t("السجل التجاري", "Commercial registration")
                    : t("رقم التسجيل", "Registration no.")}
                </dt>
                <dd className="font-medium" dir="ltr">
                  {b.registrationNumber}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-muted-foreground">{t("الموقع", "Website")}</dt>
              <dd className="font-medium" dir="ltr">
                sanaalrayhana.sa
              </dd>
            </div>
          </dl>
        </div>
      </Section>
    </>
  );
}
