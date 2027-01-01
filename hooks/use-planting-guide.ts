"use client"

/**
 * Month selection for the planting guide.
 * Opens on the current month and keeps the selected tab scrolled into view.
 */

import { useEffect, useRef, useState } from "react"
import { months } from "@/content/planting-guide"

/**
 * Tracks the selected month index and a ref for the tab row.
 * The effect centres the active tab when the month changes, including on first open.
 */
export function usePlantingGuide() {
  const [monthIndex, setMonthIndex] = useState(() => new Date().getMonth())
  const tabRowRef = useRef<HTMLDivElement>(null)
  const month = months[monthIndex]

  useEffect(() => {
    const row = tabRowRef.current
    const tab = row?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (row && tab) row.scrollLeft = tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2
  }, [monthIndex])

  return { monthIndex, setMonthIndex, month, tabRowRef, months }
}
