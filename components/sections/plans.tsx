/**
 * Monthly care plans and one-off project price ranges.
 */

import { Check } from "lucide-react"
import { revealDelay } from "@/components/ui/reveal"
import { plans, projects } from "@/content/plans"
import { sectionCopy } from "@/content/site"

/** Pricing section. The Home plan is featured with the dark green card. */
export function Plans() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="bg-paper py-28 sm:py-36">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="plans-title" className="display reveal-lines max-w-3xl text-[clamp(2.4rem,5.6vw,4.75rem)]">
            <span className="line"><span>{sectionCopy.plansTitleLead}</span></span>
            <span className="line"><span style={revealDelay(120)}><span className="serif-i text-green">{sectionCopy.plansTitleAccent}</span></span></span>
          </h2>
          <p data-reveal className="max-w-xs text-ink-mute">{sectionCopy.plansLead}</p>
        </div>
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <li key={plan.id} data-reveal style={revealDelay(index * 100)} className={`relative flex flex-col rounded-[32px] p-8 sm:p-10 ${plan.featured ? "bg-green-deep text-white shadow-[0_40px_80px_-40px_rgba(20,51,38,0.7)]" : "border border-line bg-white"}`}>
              {plan.featured && <span className="absolute right-6 top-6 rounded-full bg-white/15 px-3 py-1 text-[12px] uppercase tracking-[0.14em]">Most homes</span>}
              <p className={`kicker ${plan.featured ? "!text-white/60" : ""}`}>{plan.visits}</p>
              <h3 className="mt-5 font-serif text-5xl italic">{plan.name}</h3>
              <p className={`mt-2 ${plan.featured ? "text-white/75" : "text-ink-mute"}`}>{plan.for}</p>
              <p className="mt-8 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="whitespace-nowrap text-[44px] font-medium leading-none tracking-tight tabular-nums">GH₵ {plan.price.toLocaleString()}</span>
                <span className={plan.featured ? "text-white/60" : "text-ink-mute"}>{plan.per}</span>
              </p>
              <ul className={`mt-8 space-y-3 border-t pt-6 ${plan.featured ? "border-white/15" : "border-line"}`}>
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-snug">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-white" : "text-green"}`} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#visit" className={`btn mt-10 ${plan.featured ? "bg-white text-ink hover:bg-sage" : "btn-dark"}`}>Start with a free visit</a>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="kicker" data-reveal>{sectionCopy.projectsKicker}</p>
            <p data-reveal className="mt-4 max-w-sm text-lg leading-relaxed text-ink-soft">{sectionCopy.projectsLead}</p>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {projects.map((project) => (
              <li key={project.name} data-reveal className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-5 sm:grid-cols-[1fr_1fr_auto]">
                <span className="text-xl font-medium tracking-tight">{project.name}</span>
                <span className="hidden text-ink-mute sm:block">{project.note}</span>
                <span className="font-serif text-2xl italic text-green tabular-nums">{project.range}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-sm text-ink-mute">{sectionCopy.pricesNote}</p>
      </div>
    </section>
  )
}
