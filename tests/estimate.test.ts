/**
 * Tests for the plan builder price estimate.
 * Figures are locked to the current formula so a refactor cannot quietly change a quote.
 */

import { describe, expect, it } from "vitest"
import { estimate } from "@/lib/estimate"

describe("estimate", () => {
  it("matches the default home compound shown on the page", () => {
    const result = estimate("compound", 300, "full", ["lawn", "beds"])
    expect(result.plan.id).toBe("home")
    expect(result.monthly).toBe(1450)
  })

  it("uses the pots plan for a balcony", () => {
    const result = estimate("balcony", 8, "full", ["pots"])
    expect(result.plan.id).toBe("pots")
    expect(result.monthly).toBeGreaterThanOrEqual(350)
  })

  it("never prices a plan below its base monthly figure", () => {
    const result = estimate("grounds", 500, "shade", [])
    expect(result.plan.id).toBe("estate")
    expect(result.monthly).toBeGreaterThanOrEqual(2800)
  })

  it("rounds to the nearest 50 cedis", () => {
    const result = estimate("compound", 300, "part", ["lawn"])
    expect(result.monthly % 50).toBe(0)
  })
})
