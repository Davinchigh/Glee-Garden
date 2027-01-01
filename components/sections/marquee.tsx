/**
 * Decorative scrolling band of service names under the hero.
 * Hidden from assistive tech because the same services appear later on the page.
 */

import { extras } from "@/content/services"
import { marqueeLead } from "@/content/site"

/** Infinite marquee. The list is duplicated so the CSS animation can loop without a gap. */
export function Marquee() {
  const words = [...marqueeLead, ...extras]
  return (
    <div aria-hidden="true" className="mt-20 overflow-hidden border-y border-line py-6">
      <div className="marquee flex w-max gap-12 whitespace-nowrap font-serif text-4xl italic text-ink/80 sm:text-5xl">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex items-center gap-12">
            {words.map((word) => (
              <span key={word} className="flex items-center gap-12">
                {word}
                <span className="h-2 w-2 rounded-full bg-green" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
