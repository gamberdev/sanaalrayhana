import { useRouterState } from "@tanstack/react-router";

export type Lang = "ar" | "en";
export type L = { ar: string; en: string };

export type StaticPath =
  | "/"
  | "/services"
  | "/packages"
  | "/industries"
  | "/request-quote"
  | "/roi-calculator"
  | "/about"
  | "/experience"
  | "/faq"
  | "/contact"
  | "/privacy"
  | "/terms"
  | "/refund-policy"
  | "/subscription-policy"
  | "/verification";

export type EnPath = "/en" | `/en${Exclude<StaticPath, "/">}`;

export function langFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ar";
}

export function useLang(): Lang {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return langFromPath(pathname);
}

export function localPath(to: StaticPath, lang: Lang): StaticPath | EnPath {
  if (lang === "ar") return to;
  return to === "/" ? "/en" : (`/en${to}` as EnPath);
}

/** The same page in the other language. */
export function altLangHref(pathname: string): string {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (langFromPath(clean) === "en") {
    const rest = clean.slice(3);
    return rest === "" ? "/" : rest;
  }
  return clean === "/" ? "/en" : `/en${clean}`;
}
