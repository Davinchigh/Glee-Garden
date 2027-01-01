"use client"

/**
 * Scroll state for the floating header.
 * The nav tightens after a short scroll, hides when the visitor scrolls down, and returns on the way up.
 */

import { useEffect, useState } from "react"

/**
 * Tracks whether the page has scrolled, and whether the header should tuck away.
 * Thresholds match the original nav: 24px to tighten, 500px plus a downward move to hide.
 */
export function useHeaderScroll() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 500 && y > last + 4)
      if (y < last - 4) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return { scrolled, hidden }
}
