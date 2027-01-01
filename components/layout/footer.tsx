/**
 * Site footer: logo, three label columns, the large wordmark, and the concept disclaimer.
 * Column items are plain text, matching the original page.
 */

import { Logo } from "@/components/brand/logo"
import { footer } from "@/content/site"

/** Closes the page with brand, service labels, and the concept-site note. */
export function Footer() {
  return (
    <footer className="wrap pb-10 pt-20">
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-ink-mute">{footer.tagline}</p>
        </div>
        {footer.columns.map((column) => (
          <div key={column.heading}>
            <h2 className="kicker">{column.heading}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink-soft">
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p aria-hidden="true" className="mt-20 select-none font-serif text-[clamp(4.5rem,17vw,15rem)] italic leading-[0.85] tracking-[-0.03em] text-ink">
        {footer.wordmark}
      </p>
      <p className="mt-8 max-w-[34em] border-t border-line pt-6 text-sm leading-relaxed text-ink-mute">
        {footer.legal}
      </p>
    </footer>
  )
}
