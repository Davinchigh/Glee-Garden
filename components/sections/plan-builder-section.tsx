/**
 * Home section that wraps the interactive plan builder.
 */

import { PlanBuilder } from "@/components/plan-builder/plan-builder"
import { revealDelay } from "@/components/ui/reveal"
import { sectionCopy } from "@/content/site"

/** Heading plus the builder. The builder itself owns the choices and the garden drawing. */
export function PlanBuilderSection() {
  return (
    <section id="build" aria-labelledby="build-title" className="wrap py-28 sm:py-36">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 id="build-title" className="display reveal-lines text-[clamp(2.4rem,5vw,4.25rem)]">
          <span className="line"><span>{sectionCopy.buildTitleLead}</span></span>
          <span className="line"><span style={revealDelay(120)}><span className="serif-i text-green">{sectionCopy.buildTitleAccent}</span></span></span>
        </h2>
        <p data-reveal className="max-w-xs text-ink-mute">{sectionCopy.buildLead}</p>
      </div>
      <div data-reveal>
        <PlanBuilder />
      </div>
    </section>
  )
}
