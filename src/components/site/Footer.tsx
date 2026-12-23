import { useSuspenseQuery } from "@tanstack/react-query";
import { BadgeCheck, Mail, MapPin, Phone } from "lucide-react";

import { licensedActivities } from "@/content/general";
import type { StaticPath } from "@/lib/i18n";
import { siteConfigQuery } from "@/lib/site-query";

import { LLink } from "./LLink";
import { Logo } from "./Logo";
import { useT } from "./useT";

const legal: { to: StaticPath; ar: string; en: string }[] = [
  { to: "/privacy", ar: "سياسة الخصوصية", en: "Privacy policy" },
  { to: "/terms", ar: "الشروط والأحكام", en: "Terms and conditions" },
  { to: "/refund-policy", ar: "الاسترداد والإلغاء", en: "Refunds and cancellation" },
  { to: "/subscription-policy", ar: "الاشتراك والتجديد", en: "Subscription and renewal" },
];
const links: { to: StaticPath; ar: string; en: string }[] = [
  { to: "/services", ar: "الخدمات", en: "Services" },
  { to: "/packages", ar: "الباقات", en: "Packages" },
  { to: "/industries", ar: "القطاعات", en: "Industries" },
  { to: "/founder", ar: "المؤسس", en: "Founder" },
  { to: "/faq", ar: "الأسئلة الشائعة", en: "FAQ" },
  { to: "/contact", ar: "تواصل معنا", en: "Contact" },
];

export function Footer() {
  const { lang, t, tl } = useT();
  const { data } = useSuspenseQuery(siteConfigQuery);
  const b = data.business;
  const cert = data.certificate;
  const city = lang === "ar" ? b.cityAr : b.cityEn;
  const address = lang === "ar" ? b.addressAr : b.addressEn;
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo onDark />
          <p className="text-sm leading-relaxed text-navy-muted">
            {t(
              "خدمات الدعم والصيانة وإدارة تقنية المعلومات للمنشآت الصغيرة والمتوسطة.",
              "IT support, maintenance and management services for small and medium businesses.",
            )}
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold text-gold">{t("روابط", "Explore")}</h2>
          <ul className="space-y-2 text-sm">
            {links.map((x) => (
              <li key={x.to}>
                <LLink to={x.to} className="text-navy-muted hover:text-navy-foreground">
                  {t(x.ar, x.en)}
                </LLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold text-gold">{t("السياسات", "Policies")}</h2>
          <ul className="space-y-2 text-sm">
            {legal.map((x) => (
              <li key={x.to}>
                <LLink to={x.to} className="text-navy-muted hover:text-navy-foreground">
                  {t(x.ar, x.en)}
                </LLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold text-gold">
            {t("بيانات المنشأة", "Business information")}
          </h2>
          <ul className="space-y-2 text-sm text-navy-muted">
            <li className="text-navy-foreground">{lang === "ar" ? b.legalNameAr : b.nameEn}</li>
            {b.registrationNumber && (
              <li>
                {t("السجل التجاري", "Commercial registration")}:{" "}
                <span dir="ltr">{b.registrationNumber}</span>
              </li>
            )}
            {licensedActivities
              .filter((a) => a.code !== "620216")
              .map((a) => (
                <li key={a.code}>
                  <span dir="ltr">{a.code}</span> · {tl(a.name)}
                </li>
              ))}
            {(city || address) && (
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {[address, city, t("المملكة العربية السعودية", "Saudi Arabia")]
                    .filter(Boolean)
                    .join(t("، ", ", "))}
                </span>
              </li>
            )}
            {b.phone && (
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${b.phone}`} dir="ltr" className="hover:text-navy-foreground">
                  {b.phone}
                </a>
              </li>
            )}
            {b.email && (
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${b.email}`} dir="ltr" className="hover:text-navy-foreground">
                  {b.email}
                </a>
              </li>
            )}
          </ul>
          {cert && (
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-md border border-gold/50 px-3 py-2 text-sm text-navy-foreground hover:bg-navy-foreground/10"
            >
              <BadgeCheck className="size-4 text-gold" aria-hidden="true" />
              <span>
                {t("توثيق التجارة الإلكترونية", "E-commerce Verification")}
                {cert.number ? ` · ${cert.number}` : ""}
                {cert.expired ? ` (${t("منتهي", "expired")})` : ""}
              </span>
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-navy-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © <span dir="ltr">2026</span> {lang === "ar" ? b.legalNameAr : b.nameEn}.{" "}
            {t("جميع الحقوق محفوظة.", "All rights reserved.")}
          </span>
          <LLink to="/verification" className="hover:text-navy-foreground">
            {t("حالة توثيق التجارة الإلكترونية", "E-commerce verification status")}
          </LLink>
        </div>
      </div>
    </footer>
  );
}
