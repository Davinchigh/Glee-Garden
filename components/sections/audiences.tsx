/**
 * Four client cards: homes, balconies, businesses, and estates.
 */

import { revealDelay } from "@/components/ui/reveal"
import { audiences } from "@/content/audiences"
import { sectionCopy } from "@/content/site"

/** "Who we garden for" grid. Cards lift slightly on hover. */
export function Audiences() {
  return (
    <section aria-labelledby="who-title" className="wrap pb-28 sm:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="who-title" className="display reveal-lines max-w-3xl text-[clamp(2.4rem,5vw,4.25rem)]">
          <span className="line"><span>{sectionCopy.audiencesTitle}</span></span>
        </h2>
        <p data-reveal className="max-w-xs text-ink-mute">{sectionCopy.audiencesLead}</p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((audience, index) => (
          <li key={audience.id} data-reveal style={revealDelay(index * 80)} className="group rounded-[28px] border border-line bg-white p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(17,22,19,0.5)]">
            <p className="font-serif text-5xl italic text-green">0{index + 1}</p>
            <h3 className="mt-8 text-2xl font-medium leading-tight">{audience.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-mute">{audience.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
