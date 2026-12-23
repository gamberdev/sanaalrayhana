import { useLang, type L, type Lang } from "@/lib/i18n";

export function useT(): { lang: Lang; t: (ar: string, en: string) => string; tl: (l: L) => string } {
  const lang = useLang();
  return {
    lang,
    t: (ar, en) => (lang === "ar" ? ar : en),
    tl: (l) => l[lang],
  };
}
