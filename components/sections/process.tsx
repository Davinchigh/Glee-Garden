/**
 * Three process steps and the four promises underneath.
 */

import { revealDelay } from "@/components/ui/reveal"
import { promises } from "@/content/promises"
import { steps } from "@/content/process"
import { sectionCopy } from "@/content/site"

/** How a job runs, from the free visit to ongoing care. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="wrap py-28 sm:py-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="kicker" data-reveal>{sectionCopy.processKicker}</p>
          <h2 id="process-title" className="display reveal-lines mt-5 text-[clamp(2.4rem,5vw,4.25rem)]">
            <span className="line"><span>{sectionCopy.processTitleLead}</span></span>
            <span className="line"><span style={revealDelay(120)}><span className="serif-i text-green">{sectionCopy.processTitleAccent}</span></span></span>
          </h2>
        </div>
        <ol className="grid gap-10 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.n} data-reveal style={revealDelay(index * 120)} className="border-t border-ink pt-6">
              <p className="font-serif text-6xl italic text-green">{step.n}</p>
              <h3 className="mt-6 text-2xl font-medium">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-mute">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <ul className="mt-20 grid gap-x-10 gap-y-2 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((promise, index) => (
          <li key={promise.title} data-reveal style={revealDelay(index * 80)} className="py-4">
            <h3 className="text-lg font-medium">{promise.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-mute">{promise.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
