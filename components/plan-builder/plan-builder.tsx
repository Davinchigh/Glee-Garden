"use client"

/**
 * Build your garden plan: choose a space, size, sun and needs, and a little garden grows to match.
 * Gives the plan that fits and an indicative monthly price. Nothing is sent anywhere.
 */

import { GardenPreview } from "@/components/plan-builder/garden-preview"
import { PlanBuilderControls } from "@/components/plan-builder/plan-builder-controls"
import { usePlanBuilder } from "@/hooks/use-plan-builder"

/**
 * Two-column builder. The drawing is decorative. The controls and live price are the working UI.
 */
export function PlanBuilder() {
  const builder = usePlanBuilder()

  return (
    <div className="builder grid overflow-hidden rounded-[32px] border border-line bg-white lg:grid-cols-[1.05fr_1fr]">
      <GardenPreview space={builder.space} size={builder.size} sun={builder.sun} hasNeed={builder.hasNeed} />
      <PlanBuilderControls
        space={builder.space}
        size={builder.size}
        sun={builder.sun}
        sizeRange={builder.sizeRange}
        plan={builder.plan}
        monthly={builder.monthly}
        hasNeed={builder.hasNeed}
        toggleNeed={builder.toggleNeed}
        chooseSpace={builder.chooseSpace}
        setSize={builder.setSize}
        setSun={builder.setSun}
      />
    </div>
  )
}
