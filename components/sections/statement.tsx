/**
 * Large statement whose words light up as the visitor scrolls.
 * useSiteMotion sets each .word opacity from scroll position.
 */

import { statement } from "@/content/site"

/** Splits the statement into words so motion can highlight them one by one. */
export function Statement() {
  return (
    <section aria-label="What we do" className="wrap py-28 sm:py-40">
      <p className="kicker" data-reveal>{statement.kicker}</p>
      <p className="statement mt-8 max-w-5xl text-[clamp(1.9rem,4.4vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.035em] text-ink">
        {statement.text.split(" ").map((word, i) => (
          <span key={i} className="word" style={{ opacity: 0.18 }}>
            {word}{" "}
          </span>
        ))}
      </p>
    </section>
  )
}
