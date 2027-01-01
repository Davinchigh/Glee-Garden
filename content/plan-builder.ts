/**
 * Choices for the plan builder: spaces, size sliders, sun levels, and garden needs.
 * The matching price lives in lib/estimate.ts.
 */

import type { Need, SizeRange, Space, SunId } from "@/content/types"

export const spaces: Space[] = [
  { id: "balcony", label: "Balcony or pots", base: "pots" },
  { id: "compound", label: "Home compound", base: "home" },
  { id: "grounds", label: "Estate or business", base: "estate" },
]

export const needs: Need[] = [
  { id: "lawn", label: "Lawn care", add: 150, home: true },
  { id: "beds", label: "Flower beds", add: 120, home: true },
  { id: "veg", label: "Kitchen garden", add: 140, home: true },
  { id: "trees", label: "Trees and hedges", add: 180, home: true },
  { id: "water", label: "Watering system", add: 160, home: false },
  { id: "pots", label: "Pots and planters", add: 90, home: false },
]

export const sizes: Record<Space["id"], SizeRange> = {
  balcony: { min: 2, max: 40, step: 1, start: 8 },
  compound: { min: 50, max: 1200, step: 25, start: 300 },
  grounds: { min: 500, max: 8000, step: 100, start: 2000 },
}

export const sunOptions: { id: SunId; label: string; preview: string }[] = [
  { id: "full", label: "Full sun", preview: "full sun" },
  { id: "part", label: "Part sun", preview: "part sun" },
  { id: "shade", label: "Mostly shade", preview: "mostly shade" },
]

export const defaultPlanBuilder = {
  space: "compound" as const,
  sun: "full" as const,
  chosen: ["lawn", "beds"] as Need["id"][],
  balconyChosen: ["pots"] as Need["id"][],
}

export type NeedId = Need["id"]
export type SpaceId = Space["id"]
