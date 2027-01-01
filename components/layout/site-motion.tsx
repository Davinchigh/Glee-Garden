"use client"

/**
 * Mounts site-wide motion with no visible UI.
 * The work lives in useSiteMotion so the home page can drop this in once.
 */

import { useSiteMotion } from "@/hooks/use-site-motion"

/** Starts smooth scrolling, reveals, the statement highlight, and parallax. Renders nothing. */
export function SiteMotion() {
  useSiteMotion()
  return null
}
