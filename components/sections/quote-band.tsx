/**
 * Full-bleed photo band with a short quote.
 * The image uses data-parallax so site motion can shift it as the band scrolls.
 */

import { quoteBand } from "@/content/site"

/** Decorative quote band. The photo is aria-hidden because the quote carries the meaning. */
export function QuoteBand() {
  return (
    <section aria-label="A garden we love" className="relative h-[80vh] min-h-[520px] overflow-hidden">
      <img data-parallax src={quoteBand.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover will-change-transform" style={{ transform: "scale(1.15)" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      <div className="wrap relative flex h-full items-end pb-14">
        <p data-reveal className="max-w-3xl font-serif text-[clamp(2.2rem,5vw,4.5rem)] italic leading-[1.02] text-white">
          &ldquo;A garden should feel like the best room in the house.&rdquo;
        </p>
      </div>
    </section>
  )
}
