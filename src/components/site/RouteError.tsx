import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

import { useT } from "./useT";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  const { t } = useT();
  return (
    <div className="container-site flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-2xl font-bold text-navy">{t("تعذر تحميل الصفحة", "This page didn't load")}</h1>
      <Button
        className="mt-6"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        {t("حاول مرة أخرى", "Try again")}
      </Button>
    </div>
  );
}
