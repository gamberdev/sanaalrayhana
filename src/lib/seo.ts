import { findIndustry } from "@/content/industries";
import { legalPages, type LegalSlug } from "@/content/legal";
import { findService } from "@/content/services";

import type { L, Lang, StaticPath } from "./i18n";

export const SITE_URL = "https://sanaalrayhana.sa";
const brand: L = { ar: "سنا الريحانة", en: "Sana Alrayhana" };
const l = (ar: string, en: string): L => ({ ar, en });

const pages: Record<
  Exclude<StaticPath, "/privacy" | "/terms" | "/refund-policy" | "/subscription-policy">,
  { title: L; description: L }
> = {
  "/": {
    title: l(
      "سنا الريحانة | الدعم التقني وإدارة تقنية المعلومات للمنشآت",
      "Sana Alrayhana | Managed IT Support for Saudi Businesses",
    ),
    description: l(
      "خدمات الدعم والصيانة وإدارة تقنية المعلومات للمنشآت الصغيرة والمتوسطة في المنطقة الشرقية، باشتراكات شهرية مرنة.",
      "Managed IT support, maintenance and technology services for Saudi businesses in the Eastern Province, with flexible monthly subscriptions.",
    ),
  },
  "/services": {
    title: l(
      "خدمات الدعم الفني للشركات وصيانة الأجهزة",
      "IT Support and Maintenance Services for Businesses",
    ),
    description: l(
      "الدعم التقني المُدار، صيانة أجهزة الشركات، دعم نقاط البيع، الصيانة الوقائية وإدارة الخدمات التقنية.",
      "Managed IT support, office equipment maintenance, POS support, preventive maintenance and IT services management.",
    ),
  },
  "/packages": {
    title: l(
      "باقات الدعم التقني الشهرية وعقود صيانة الحاسب",
      "Monthly IT Support Packages and Maintenance Contracts",
    ),
    description: l(
      "باقات اشتراك شهرية للدعم التقني تبدأ من 499 ريالاً، بحدود واضحة للأجهزة والساعات والزيارات.",
      "Monthly IT support subscriptions from SAR 499, with clear limits for devices, hours and visits.",
    ),
  },
  "/industries": {
    title: l("حلول تقنية حسب القطاع", "IT Solutions by Industry"),
    description: l(
      "حلول الدعم التقني للمطاعم والمقاهي ومتاجر التجزئة والمكاتب العقارية والمقاولات ومراكز التدريب.",
      "IT support solutions for restaurants, retail stores, real estate offices, construction companies and training centers.",
    ),
  },
  "/request-quote": {
    title: l("اطلب عرض سعر للدعم التقني", "Request an IT Support Quotation"),
    description: l(
      "أخبرنا عن منشأتك وعدد أجهزتك لنقترح الباقة المناسبة ونرسل لك عرض سعر.",
      "Tell us about your business and devices and we will recommend a package and send a quotation.",
    ),
  },
  "/roi-calculator": {
    title: l("حاسبة تكلفة التعطل التقني", "IT Downtime Cost Calculator"),
    description: l(
      "قدّر تكلفة تعطل الأنظمة على منشأتك ونقطة التعادل لاشتراك الدعم التقني. تقدير توضيحي فقط.",
      "Estimate what IT downtime costs your business and the break-even point for a support subscription. Illustrative only.",
    ),
  },
  "/about": {
    title: l("عن مؤسسة سنا الريحانة", "About Sana Alrayhana"),
    description: l(
      "مؤسسة سعودية مرخصة لتقديم خدمات الدعم والصيانة التقنية وإدارة الخدمات التقنية.",
      "A Saudi establishment licensed for technical support, maintenance and IT services management.",
    ),
  },
  "/experience": {
    title: l("خبرة مؤسسة سنا الريحانة", "Sana Alrayhana's Experience"),
    description: l(
      "خبرة مهنية تزيد على 25 عاماً في التقنية وعمليات الخدمة وتجربة العميل تنعكس على خدماتنا.",
      "More than 25 years of professional experience in technology, service operations and customer experience, reflected in our services.",
    ),
  },
  "/faq": {
    title: l("الأسئلة الشائعة عن الدعم التقني", "IT Support Frequently Asked Questions"),
    description: l(
      "إجابات عن التغطية والأسعار وأوقات الاستجابة وما تشمله الباقات.",
      "Answers about coverage, pricing, response times and what the packages include.",
    ),
  },
  "/contact": {
    title: l("تواصل معنا", "Contact Us"),
    description: l(
      "تواصل مع سنا الريحانة للاستفسار عن خدمات الدعم الفني في الدمام والخبر والقطيف والجبيل.",
      "Contact Sana Alrayhana about IT support in Dammam, Al Khobar, Qatif and Jubail.",
    ),
  },
  "/verification": {
    title: l("توثيق التجارة الإلكترونية", "E-commerce Verification"),
    description: l(
      "حالة توثيق متجر سنا الريحانة الإلكتروني لدى المركز السعودي للأعمال.",
      "The status of Sana Alrayhana's e-commerce verification with the Saudi Business Center.",
    ),
  },
};

function url(lang: Lang, path: string): string {
  if (lang === "ar") return `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;
  return `${SITE_URL}/en${path === "/" ? "" : path}`;
}

function build(title: string, description: string, lang: Lang, path: string, withBrand = true) {
  const fullTitle = withBrand ? `${title} | ${brand[lang]}` : title;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url(lang, path) },
      { property: "og:locale", content: lang === "ar" ? "ar_SA" : "en_US" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "canonical", href: url(lang, path) },
      { rel: "alternate", hrefLang: "ar", href: url("ar", path) },
      { rel: "alternate", hrefLang: "en", href: url("en", path) },
      { rel: "alternate", hrefLang: "x-default", href: url("ar", path) },
    ],
  };
}

export function pageHead(path: keyof typeof pages, lang: Lang) {
  const p = pages[path];
  return build(p.title[lang], p.description[lang], lang, path, path !== "/");
}

export function legalHead(slug: LegalSlug, lang: Lang) {
  const p = legalPages[slug];
  const first = p.sections[0];
  return build(p.title[lang], first ? first.p[lang] : p.title[lang], lang, `/${slug}`);
}

export function serviceHead(slug: string, lang: Lang) {
  const s = findService(slug);
  if (!s) return { meta: [{ title: brand[lang] }, { name: "robots", content: "noindex" }] };
  return build(s.name[lang], s.summary[lang], lang, `/services/${slug}`);
}

export function industryHead(slug: string, lang: Lang) {
  const i = findIndustry(slug);
  if (!i) return { meta: [{ title: brand[lang] }, { name: "robots", content: "noindex" }] };
  return build(
    lang === "ar" ? `الدعم التقني لقطاع ${i.name.ar}` : `IT Support for ${i.name.en}`,
    i.intro[lang],
    lang,
    `/industries/${slug}`,
  );
}

export function organizationJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Sana Alrayhana",
    alternateName: "مؤسسة سنا الريحانة",
    url: SITE_URL,
    areaServed: ["Dammam", "Al Khobar", "Dhahran", "Qatif", "Saihat", "Jubail"],
    address: { "@type": "PostalAddress", addressRegion: "Eastern Province", addressCountry: "SA" },
    serviceType: [
      "Managed IT support",
      "Office equipment maintenance",
      "POS technical support",
      "IT services management",
    ],
  });
}
