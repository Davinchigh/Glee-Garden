/**
 * Sliding arrow used inside dark call-to-action buttons.
 * Two copies of the icon swap on hover via the .arrow-swap styles in globals.css.
 */

import { ArrowUpRight } from "lucide-react"

/** Decorative arrow pair. Hidden from assistive tech because the button text already names the action. */
export function Arrow() {
  return (
    <span className="arrow-swap" aria-hidden="true">
      <ArrowUpRight className="a1 h-4 w-4" />
      <ArrowUpRight className="a2 h-4 w-4" />
    </span>
  )
}
