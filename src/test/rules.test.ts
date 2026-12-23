import { describe, expect, it } from "vitest";

import { recommendPlan, formatSar, type PlanLimits } from "@/lib/plans";
import { computeRoi } from "@/lib/roi";

const plans: PlanLimits[] = [
  { slug: "starter", deviceLimit: 5, branchLimit: 1, displayOrder: 1 },
  { slug: "business", deviceLimit: 15, branchLimit: 1, displayOrder: 2 },
  { slug: "managed", deviceLimit: 30, branchLimit: 1, displayOrder: 3 },
  { slug: "custom", deviceLimit: null, branchLimit: null, displayOrder: 4 },
];

describe("package recommendation", () => {
  it("picks the smallest package that covers the devices", () => {
    expect(recommendPlan({ devices: 5, branches: 1, services: [] }, plans)).toBe("starter");
    expect(recommendPlan({ devices: 6, branches: 1, services: [] }, plans)).toBe("business");
    expect(recommendPlan({ devices: 30, branches: 1, services: [] }, plans)).toBe("managed");
  });
  it("recommends a custom quotation beyond package limits", () => {
    expect(recommendPlan({ devices: 31, branches: 1, services: [] }, plans)).toBe("custom");
    expect(recommendPlan({ devices: 4, branches: 2, services: [] }, plans)).toBe("custom");
  });
  it("moves up to the package that includes the requested service", () => {
    expect(recommendPlan({ devices: 4, branches: 1, services: ["it_management"] }, plans)).toBe("managed");
    expect(recommendPlan({ devices: 4, branches: 1, services: ["preventive_maintenance"] }, plans)).toBe("business");
  });
});

describe("downtime calculator", () => {
  it("computes lost contribution and break-even", () => {
    const r = computeRoi({ hourlyRevenue: 1000, downtimeHours: 10, lostPercent: 50, marginPercent: 40, subscriptionPrice: 1299 });
    expect(r.monthlyLoss).toBe(2000);
    expect(r.annualLoss).toBe(24000);
    expect(r.breakEvenHours).toBeCloseTo(6.495, 3);
  });
  it("handles zero and invalid inputs", () => {
    const r = computeRoi({ hourlyRevenue: 0, downtimeHours: Number.NaN, lostPercent: -5, marginPercent: 400, subscriptionPrice: 499 });
    expect(r.monthlyLoss).toBe(0);
    expect(r.breakEvenHours).toBeNull();
  });
});

describe("price formatting", () => {
  it("shows halalas as riyals", () => {
    expect(formatSar(49900, "en")).toBe("499");
    expect(formatSar(129900, "en")).toBe("1,299");
  });
});
