/**
 * Closing visit section: invitation copy and the concept booking form.
 */

import { VisitForm } from "@/components/visit/visit-form"
import { revealDelay } from "@/components/ui/reveal"
import { sectionCopy, visitSection } from "@/content/site"

/** Dark green panel at the end of the page. The form does not send a request. */
export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto grid max-w-[1400px] gap-14 rounded-[36px] bg-green-deep px-6 py-20 text-white sm:px-14 sm:py-28 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="kicker !text-white/60">{visitSection.kicker}</p>
          <h2 id="visit-title" className="display reveal-lines mt-5 text-[clamp(2.6rem,5.4vw,4.75rem)]">
            <span className="line"><span>{sectionCopy.visitTitleLead}</span></span>
            <span className="line"><span style={revealDelay(120)}><span className="serif-i">{sectionCopy.visitTitleAccent}</span></span></span>
          </h2>
          <p data-reveal className="mt-8 max-w-sm text-lg leading-relaxed text-white/75">{visitSection.lead}</p>
        </div>
        <div data-reveal>
          <VisitForm />
        </div>
      </div>
    </section>
  )
}
