export type RoiInput = {
  hourlyRevenue: number;
  downtimeHours: number;
  lostPercent: number;
  marginPercent: number;
  subscriptionPrice: number;
};

export type RoiResult = {
  lossPerHour: number;
  monthlyLoss: number;
  annualLoss: number;
  /** Downtime hours to avoid per month for the subscription to pay for itself; null when it cannot be computed. */
  breakEvenHours: number | null;
};

function nonNegative(n: number): number {
  return Number.isFinite(n) && n > 0 ? n : 0;
}
function percent(n: number): number {
  return Math.min(100, nonNegative(n)) / 100;
}

/** Estimated lost contribution = hourly revenue x downtime hours x lost % x contribution margin. */
export function computeRoi(input: RoiInput): RoiResult {
  const lossPerHour =
    nonNegative(input.hourlyRevenue) * percent(input.lostPercent) * percent(input.marginPercent);
  const monthlyLoss = lossPerHour * nonNegative(input.downtimeHours);
  const price = nonNegative(input.subscriptionPrice);
  return {
    lossPerHour,
    monthlyLoss,
    annualLoss: monthlyLoss * 12,
    breakEvenHours: lossPerHour > 0 && price > 0 ? price / lossPerHour : null,
  };
}
