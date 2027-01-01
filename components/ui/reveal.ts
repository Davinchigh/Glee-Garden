/**
 * Shared delay style for reveal-on-scroll elements.
 * The CSS reads --d as the transition delay, matching the original inline styles.
 */

import type { CSSProperties } from "react"

/**
 * Builds the inline style that staggers a reveal.
 * Pass milliseconds, for example 80 for the first hero line.
 */
export function revealDelay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties
}
