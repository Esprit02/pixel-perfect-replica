import { describe, expect, it } from "vitest";
import { vpnPlans } from "@/data/catalog";
import { formatNaira } from "@/lib/ui-kit";

describe("VPN plans", () => {
  it("charges the agreed prices for 30 days", () => {
    expect(vpnPlans.map((p) => [p.name, p.price, p.durationDays])).toEqual([
      ["Standard", 3999, 30],
      ["Plus", 6999, 30],
      ["Pro", 8500, 30],
    ]);
  });

  it("highlights only Plus as the popular plan", () => {
    expect(vpnPlans.filter((p) => p.popular).map((p) => p.name)).toEqual(["Plus"]);
  });

  it("shows prices in Naira", () => {
    expect(formatNaira(3999)).toBe("₦3,999");
  });
});
