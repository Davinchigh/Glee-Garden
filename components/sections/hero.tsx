/**
 * Home hero: headline, lead, visit and services buttons, and the garden photo with the free-visit badge.
 */

import { Mark } from "@/components/brand/logo"
import { Arrow } from "@/components/ui/arrow"
import { revealDelay } from "@/components/ui/reveal"
import { hero } from "@/content/site"

/** Opening section of the home page. The photo frame opens on load via the .hero-frame styles. */
export function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="wrap pb-10 pt-32 sm:pt-40">
        <h1 id="hero-title" className="display reveal-lines text-[clamp(3.2rem,9.4vw,9.25rem)] text-ink">
          <span className="line">
            <span style={revealDelay(80)}>Gardening in</span>
          </span>
          <span className="line">
            <span style={revealDelay(200)}>
              your home, <span className="serif-i text-green">made joyful.</span>
            </span>
          </span>
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
          <p data-reveal style={revealDelay(350)} className="max-w-md text-lg leading-relaxed text-ink-soft">
            {hero.lead}
          </p>
          <div data-reveal style={revealDelay(450)} className="flex flex-wrap gap-3 md:justify-end">
            <a href="#visit" className="btn-dark">
              Book a free garden visit <Arrow />
            </a>
            <a href="#services" className="btn-ghost">{hero.servicesCta}</a>
          </div>
        </div>
      </section>
      <div className="px-3 sm:px-5">
        <div className="hero-frame relative mx-auto max-w-[1400px] overflow-hidden">
          <img src={hero.image} alt={hero.imageAlt} className="aspect-[4/5] w-full object-cover sm:aspect-[16/8]" fetchPriority="high" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-auto">
            <div className="flex items-center gap-3 rounded-2xl border border-white/50 bg-white/65 p-3 pr-5 backdrop-blur-xl">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white"><Mark className="h-7 w-7" /></span>
              <div>
                <p className="text-[15px] font-medium text-ink">{hero.badgeTitle}</p>
                <p className="text-[13px] text-ink-soft">{hero.badgeBody}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
