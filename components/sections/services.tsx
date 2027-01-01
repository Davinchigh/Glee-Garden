/**
 * Core service cards that stack as you scroll, plus the extra care list with icons.
 */

import { Droplets, Flower2, Leaf, Recycle, Sun, Trees } from "lucide-react"
import { revealDelay } from "@/components/ui/reveal"
import { extras, services } from "@/content/services"
import { sectionCopy } from "@/content/site"

const extraIcons = [Droplets, Trees, Recycle, Leaf, Flower2, Sun]

/** Services section. Sticky cards use --i so each one sits a little lower than the last. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-paper py-24 sm:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="services-title" className="display reveal-lines max-w-3xl text-[clamp(2.4rem,5.6vw,4.75rem)]">
            <span className="line"><span>{sectionCopy.servicesTitleLead}</span></span>
            <span className="line"><span style={revealDelay(120)}><span className="serif-i text-green">{sectionCopy.servicesTitleAccent}</span></span></span>
          </h2>
          <p data-reveal className="max-w-xs text-ink-mute">{sectionCopy.servicesLead}</p>
        </div>
        <ol className="mt-16">
          {services.map((service, index) => (
            <li key={service.n} className="stack-card pb-6" style={{ "--i": index } as React.CSSProperties}>
              <article className="grid overflow-hidden rounded-[32px] border border-line bg-white shadow-[0_30px_80px_-50px_rgba(17,22,19,0.45)] md:grid-cols-2">
                <div className="flex flex-col p-7 sm:p-12">
                  <p className="kicker">{service.n} / 03</p>
                  <h3 className="mt-6 text-3xl font-medium leading-[1.05] sm:text-[44px]">{service.title}</h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">{service.body}</p>
                  <ul className="mt-8 divide-y divide-line border-y border-line md:mt-auto">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 py-3.5 text-[15px] text-ink-soft">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative min-h-[320px] overflow-hidden md:min-h-[560px]">
                  <img src={service.image} alt={service.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </article>
            </li>
          ))}
        </ol>
        <ul className="mt-14 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {extras.map((extra, index) => {
            const Icon = extraIcons[index]
            return (
              <li key={extra} data-reveal style={revealDelay(index * 60)} className="group flex items-center gap-4 border-b border-line py-5 text-lg tracking-tight">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-sage text-green transition-colors duration-500 group-hover:bg-green group-hover:text-white">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                {extra}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
