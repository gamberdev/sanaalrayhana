import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Globe, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { altLangHref, type StaticPath } from "@/lib/i18n";

import { LLink } from "./LLink";
import { Logo } from "./Logo";
import { useT } from "./useT";

const nav: { to: StaticPath; ar: string; en: string }[] = [
  { to: "/services", ar: "الخدمات", en: "Services" },
  { to: "/packages", ar: "الباقات", en: "Packages" },
  { to: "/industries", ar: "القطاعات", en: "Industries" },
  { to: "/roi-calculator", ar: "حاسبة التعطل", en: "Downtime calculator" },
  { to: "/about", ar: "من نحن", en: "About" },
  { to: "/contact", ar: "تواصل معنا", en: "Contact" },
];

function LangSwitch() {
  const { lang } = useT();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const href = altLangHref(pathname);
  return (
    <a
      href={href}
      hrefLang={lang === "ar" ? "en" : "ar"}
      lang={lang === "ar" ? "en" : "ar"}
      onClick={(e) => {
        e.preventDefault();
        void navigate({ href });
      }}
      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-sm font-medium text-navy hover:bg-accent"
    >
      <Globe className="size-4" aria-hidden="true" />
      {lang === "ar" ? "English" : "العربية"}
    </a>
  );
}

export function Header() {
  const { lang, t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="container-site flex h-18 items-center justify-between gap-4 py-3">
        <LLink to="/" className="shrink-0">
          <Logo />
        </LLink>
        <nav aria-label={t("التنقل الرئيسي", "Main navigation")} className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <LLink key={n.to} to={n.to} className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-navy">
              {t(n.ar, n.en)}
            </LLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch />
          <Button asChild className="hidden sm:inline-flex">
            <LLink to="/request-quote">{t("اطلب عرض سعر", "Request a quote")}</LLink>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label={t("القائمة", "Menu")}>
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={lang === "ar" ? "right" : "left"} className="w-72 p-6">
              <SheetTitle className="sr-only">{t("القائمة", "Menu")}</SheetTitle>
              <nav className="mt-8 flex flex-col gap-1">
                {nav.map((n) => (
                  <LLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base font-medium hover:bg-accent">
                    {t(n.ar, n.en)}
                  </LLink>
                ))}
                <Button asChild className="mt-4">
                  <LLink to="/request-quote" onClick={() => setOpen(false)}>
                    {t("اطلب عرض سعر", "Request a quote")}
                  </LLink>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
