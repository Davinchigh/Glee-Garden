/**
 * About section: gardener photo, short introduction, and the four values.
 */

import { revealDelay } from "@/components/ui/reveal"
import { values } from "@/content/process"
import { about } from "@/content/site"

/** Meet the fictional senior gardener and the values the concept brand is written around. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap grid items-center gap-12 pb-28 sm:pb-36 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <div data-mask className="overflow-hidden rounded-[28px]">
        <img src={about.image} alt={about.imageAlt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
      </div>
      <div>
        <p className="kicker" data-reveal>{about.kicker}</p>
        <h2 id="about-title" className="display reveal-lines mt-5 text-[clamp(2.4rem,5vw,4.25rem)]">
          <span className="line"><span>{about.name}</span></span>
          <span className="line"><span style={revealDelay(120)}><span className="serif-i text-green">{about.role}</span></span></span>
        </h2>
        <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
          {about.body}
        </p>
        <dl className="mt-12 grid gap-x-10 sm:grid-cols-2">
          {values.map((value, index) => (
            <div key={value.title} data-reveal style={revealDelay(index * 80)} className="border-t border-line py-5">
              <dt className="font-medium">{value.title}</dt>
              <dd className="mt-1 text-[15px] text-ink-mute">{value.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
