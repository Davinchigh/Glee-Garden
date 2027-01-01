/**
 * Home section that wraps the monthly planting guide.
 */

import { PlantingGuide } from "@/components/planting-guide/planting-guide"
import { revealDelay } from "@/components/ui/reveal"
import { sectionCopy } from "@/content/site"

/** Heading plus the month tabs. The guide opens on the current month. */
export function Guide() {
  return (
    <section id="guide" aria-labelledby="guide-title" className="bg-paper py-28 sm:py-36">
      <div className="wrap">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 id="guide-title" className="display reveal-lines text-[clamp(2.4rem,5vw,4.25rem)]">
            <span className="line"><span>{sectionCopy.guideTitleLead}</span></span>
            <span className="line"><span style={revealDelay(120)}><span className="serif-i text-green">{sectionCopy.guideTitleAccent}</span></span></span>
          </h2>
          <p data-reveal className="max-w-xs text-ink-mute">{sectionCopy.guideLead}</p>
        </div>
        <div data-reveal>
          <PlantingGuide />
        </div>
      </div>
    </section>
  )
}
