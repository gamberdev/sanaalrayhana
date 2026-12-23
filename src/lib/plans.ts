import type { Lang } from "./i18n";

export type PlanLimits = {
  slug: string;
  deviceLimit: number | null;
  branchLimit: number | null;
  displayOrder: number;
};

export type Requirements = {
  devices: number;
  branches: number;
  services: string[];
};

/** Lowest package that includes a requested service. Editable rule set. */
export const MIN_PLAN_FOR_SERVICE: Record<string, string> = {
  preventive_maintenance: "business",
  it_management: "managed",
  software_subscriptions: "managed",
};

export const CUSTOM_PLAN = "custom";

/**
 * Recommends the smallest package whose device and branch limits cover the request and that
 * includes every requested service. Anything beyond the limits gets a custom quotation.
 */
export function recommendPlan(req: Requirements, plans: PlanLimits[]): string {
  const limited = plans
    .filter((p) => p.deviceLimit !== null && p.branchLimit !== null)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  let minIndex = 0;
  for (const service of req.services) {
    const min = MIN_PLAN_FOR_SERVICE[service];
    if (!min) continue;
    const idx = limited.findIndex((p) => p.slug === min);
    if (idx === -1) return CUSTOM_PLAN;
    minIndex = Math.max(minIndex, idx);
  }
  const match = limited
    .slice(minIndex)
    .find((p) => (p.deviceLimit ?? 0) >= req.devices && (p.branchLimit ?? 0) >= req.branches);
  return match ? match.slug : CUSTOM_PLAN;
}

/** Formats halalas as SAR, e.g. 49900 -> "499". */
export function formatSar(amountMinor: number, lang: Lang): string {
  const value = amountMinor / 100;
  return new Intl.NumberFormat(lang === "ar" ? "ar-SA-u-nu-latn" : "en-SA", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}
