import { useT } from "./useT";

/** Original logo concept: a geometric sunrise over a circuit baseline. Replace with the official logo when available. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-navy" />
      <g fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-gold">
        <path d="M18 42a14 14 0 0 1 28 0" />
        <path d="M32 14v6M14.5 22.5l4.2 4.2M49.5 22.5l-4.2 4.2" />
      </g>
      <path d="M12 42h40" strokeWidth="3" strokeLinecap="round" className="stroke-primary" />
      <path d="M20 50h24" strokeWidth="3" strokeLinecap="round" className="stroke-primary/60" />
      <circle cx="32" cy="42" r="3.2" className="fill-gold" />
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  const { t } = useT();
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="size-10 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className={`text-lg font-bold tracking-tight ${onDark ? "text-navy-foreground" : "text-navy"}`}>
          {t("سنا الريحانة", "Sana Alrayhana")}
        </span>
        <span className={`text-[0.7rem] font-medium ${onDark ? "text-navy-muted" : "text-muted-foreground"}`}>
          {t("خدمات وإدارة تقنية المعلومات", "IT Services & Management")}
        </span>
      </span>
    </span>
  );
}
