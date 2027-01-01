"use client"

/**
 * Monthly planting guide for southern Ghana.
 * Pick a month to see what to sow and one care tip. Opens on the current month.
 */

import { months, plantingGuideNote } from "@/content/planting-guide"
import { usePlantingGuide } from "@/hooks/use-planting-guide"

/** Tab list of months and a panel with plants and a care tip for the selected month. */
export function PlantingGuide() {
  const { monthIndex, setMonthIndex, month, tabRowRef } = usePlantingGuide()

  return (
    <div className="overflow-hidden rounded-[32px] border border-line bg-white">
      <div ref={tabRowRef} role="tablist" aria-label="Month" className="flex overflow-x-auto border-b border-line">
        {months.map((entry, index) => (
          <button
            key={entry.m}
            role="tab"
            type="button"
            aria-selected={index === monthIndex}
            aria-controls="month-panel"
            onClick={() => setMonthIndex(index)}
            className={`relative min-h-14 min-w-[72px] flex-1 shrink-0 text-[15px] transition-colors duration-300 ${index === monthIndex ? "text-ink" : "text-ink-mute hover:text-ink"}`}
          >
            {entry.m}
            <span aria-hidden="true" className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-green transition-transform duration-500 ease-out ${index === monthIndex ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>
      <div id="month-panel" role="tabpanel" aria-live="polite" className="grid gap-10 p-7 sm:p-12 md:grid-cols-[0.9fr_1.1fr]">
        <div key={month.m} className="animate-[fadeUp_0.7s_cubic-bezier(0.16,1,0.3,1)]">
          <p className="kicker">{month.season}</p>
          <p className="mt-3 font-serif text-[88px] leading-none tracking-tight text-green sm:text-[120px]">{month.m}</p>
        </div>
        <div key={month.m + "b"} className="grid content-start gap-8 animate-[fadeUp_0.7s_cubic-bezier(0.16,1,0.3,1)_0.06s_both]">
          <div>
            <h3 className="kicker">Plant now</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {month.plant.map((plant) => (
                <li key={plant} className="flex items-center justify-between py-3.5 text-lg tracking-tight">
                  {plant}
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="kicker">Care tip</h3>
            <p className="mt-3 text-xl leading-snug tracking-tight text-ink-soft">{month.care}</p>
          </div>
        </div>
      </div>
      <p className="border-t border-line px-7 py-4 text-sm text-ink-mute sm:px-12">{plantingGuideNote}</p>
    </div>
  )
}
