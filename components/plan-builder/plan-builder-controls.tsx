"use client"

/**
 * Plan builder choices and the resulting plan card.
 * Space, size, sun, and needs are controlled by the parent so the garden drawing can stay in sync.
 */

import { needs, spaces, sunOptions, type NeedId, type SpaceId } from "@/content/plan-builder"
import type { Plan, SizeRange, SunId } from "@/content/types"

type PlanBuilderControlsProps = {
  space: SpaceId
  size: number
  sun: SunId
  sizeRange: SizeRange
  plan: Plan
  monthly: number
  hasNeed: (id: NeedId) => boolean
  toggleNeed: (id: NeedId) => void
  chooseSpace: (id: SpaceId) => void
  setSize: (size: number) => void
  setSun: (sun: SunId) => void
}

/** Right-hand column of the builder: chips, size slider, and the best-fit plan. */
export function PlanBuilderControls({
  space,
  size,
  sun,
  sizeRange,
  plan,
  monthly,
  hasNeed,
  toggleNeed,
  chooseSpace,
  setSize,
  setSun,
}: PlanBuilderControlsProps) {
  const unit = "m²"

  return (
    <div className="flex flex-col gap-7 p-7 sm:p-10">
      <fieldset>
        <legend className="kicker">Your space</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {spaces.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={space === option.id}
              onClick={() => chooseSpace(option.id)}
              className="chip"
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="kicker flex justify-between">
          <span>Roughly how big</span>
          <span className="tabular-nums normal-case tracking-normal text-ink">
            {size.toLocaleString()} {unit}
          </span>
        </span>
        <input type="range" min={sizeRange.min} max={sizeRange.max} step={sizeRange.step} value={size} onChange={(e) => setSize(Number(e.target.value))} className="range mt-4 w-full" />
      </label>

      <fieldset>
        <legend className="kicker">Sun</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sunOptions.map((option) => (
            <button key={option.id} type="button" aria-pressed={sun === option.id} onClick={() => setSun(option.id)} className="chip">
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="kicker">What it needs</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {needs.map((need) => (
            <button key={need.id} type="button" aria-pressed={hasNeed(need.id)} onClick={() => toggleNeed(need.id)} className="chip">
              {need.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" className="mt-auto rounded-3xl bg-green-deep p-6 text-white sm:p-7">
        <p className="text-[13px] uppercase tracking-[0.16em] text-white/60">Best fit</p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-serif text-4xl italic">{plan.name} plan</p>
          <p className="text-right">
            <span className="text-[13px] text-white/60">about </span>
            <span className="font-serif text-4xl tabular-nums">GH₵ {monthly.toLocaleString()}</span>
            <span className="text-[13px] text-white/60"> / month</span>
          </p>
        </div>
        <p className="mt-3 text-[15px] text-white/75">
          {plan.visits}. An indicative concept price: the free visit gives you a fixed quote.
        </p>
        <a href="#visit" className="btn mt-5 bg-white text-ink hover:bg-sage">
          Book the free visit
        </a>
      </div>
    </div>
  )
}
