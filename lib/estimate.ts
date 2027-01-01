/**
 * Indicative monthly price for the plan builder.
 * Uses the care plan that matches the space, then scales by size, sun, and needs.
 */

import { needs, spaces, type NeedId, type SpaceId } from "@/content/plan-builder"
import { plans, type Plan } from "@/content/plans"
import type { SunId } from "@/content/types"

export type { Plan }

/**
 * Works out which plan fits and a rough monthly price.
 * The figure is rounded to the nearest 50 cedis and never falls below the plan's base price.
 */
export function estimate(space: SpaceId, size: number, sun: SunId, chosen: NeedId[]) {
  const plan = plans.find((p) => p.id === spaces.find((s) => s.id === space)!.base)!
  const sizeFactor = space === "balcony" ? 1 + size / 40 : space === "compound" ? 0.7 + size / 600 : 0.8 + size / 2500
  const extras = chosen.reduce((sum, id) => sum + (needs.find((n) => n.id === id)?.add ?? 0), 0)
  const sunFactor = sun === "full" ? 1.08 : sun === "shade" ? 0.96 : 1
  const raw = (plan.price * sizeFactor + extras * (space === "grounds" ? 2.5 : 1)) * sunFactor
  return { plan, monthly: Math.max(plan.price, Math.round(raw / 50) * 50) }
}
