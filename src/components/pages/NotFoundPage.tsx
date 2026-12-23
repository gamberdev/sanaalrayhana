import { LLink } from "@/components/site/LLink";
import { useT } from "@/components/site/useT";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  const { t } = useT();
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-7xl font-bold text-gold" dir="ltr">404</p>
      <h1 className="mt-4 text-2xl font-bold text-navy">{t("الصفحة غير موجودة", "Page not found")}</h1>
      <p className="mt-2 text-muted-foreground">
        {t("الصفحة التي تبحث عنها غير موجودة أو تم نقلها.", "The page you are looking for does not exist or has been moved.")}
      </p>
      <Button asChild className="mt-6">
        <LLink to="/">{t("العودة للرئيسية", "Go home")}</LLink>
      </Button>
    </div>
  );
}
