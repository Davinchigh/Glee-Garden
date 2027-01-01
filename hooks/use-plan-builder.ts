"use client"

/**
 * State for the plan builder: space, size, sun, needs, and the live estimate.
 * Choosing a balcony resets the size slider and selects pots, matching the original builder.
 */

import { useMemo, useState } from "react"
import {
  defaultPlanBuilder,
  sizes,
  type NeedId,
  type SpaceId,
} from "@/content/plan-builder"
import type { SunId } from "@/content/types"
import { estimate } from "@/lib/estimate"

/**
 * Holds the visitor's plan builder choices and the matching plan and monthly figure.
 * Nothing is sent anywhere. The estimate is a local calculation.
 */
export function usePlanBuilder() {
  const [space, setSpace] = useState<SpaceId>(defaultPlanBuilder.space)
  const [size, setSize] = useState(sizes.compound.start)
  const [sun, setSun] = useState<SunId>(defaultPlanBuilder.sun)
  const [chosen, setChosen] = useState<NeedId[]>(defaultPlanBuilder.chosen)
  const { plan, monthly } = useMemo(() => estimate(space, size, sun, chosen), [space, size, sun, chosen])

  /** True when this need is currently selected. */
  const hasNeed = (id: NeedId) => chosen.includes(id)

  /** Adds or removes a need from the current selection. */
  const toggleNeed = (id: NeedId) =>
    setChosen((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  /**
   * Switches space, resets the size to that space's starting value,
   * and on a balcony selects pots so the drawing still has something to grow.
   */
  const chooseSpace = (id: SpaceId) => {
    setSpace(id)
    setSize(sizes[id].start)
    if (id === "balcony") setChosen(defaultPlanBuilder.balconyChosen)
  }

  return {
    space,
    size,
    sun,
    chosen,
    plan,
    monthly,
    sizeRange: sizes[space],
    hasNeed,
    toggleNeed,
    chooseSpace,
    setSize,
    setSun,
  }
}
