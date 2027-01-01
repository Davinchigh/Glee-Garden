"use client"

/**
 * Site-wide motion: Lenis smooth scrolling, reveal-on-scroll, the statement highlight, and parallax.
 * All of it switches off when the visitor prefers reduced motion.
 */

import { useEffect } from "react"
import Lenis from "lenis"

/**
 * Starts the page motion after mount and cleans it up on unmount.
 * Reduced motion still reveals content, but skips Lenis and parallax.
 */
export function useSiteMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const root = document.documentElement
    requestAnimationFrame(() => root.classList.add("loaded"))

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in")
            observer.unobserve(entry.target)
          }
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    )
    document.querySelectorAll("[data-reveal],[data-mask],.reveal-lines").forEach((el) => observer.observe(el))

    let lenis: Lenis | null = null
    let raf = 0
    const words = Array.from(document.querySelectorAll<HTMLElement>(".statement .word"))
    const statement = document.querySelector<HTMLElement>(".statement")
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"))

    const onFrame = () => {
      const vh = window.innerHeight
      if (statement && words.length) {
        const rect = statement.getBoundingClientRect()
        const progress = Math.min(Math.max((vh * 0.85 - rect.top) / (rect.height + vh * 0.35), 0), 1)
        const lit = progress * words.length
        words.forEach((word, i) => (word.style.opacity = String(reduce ? 1 : Math.min(Math.max(lit - i + 1, 0.18), 1))))
      }
      if (!reduce)
        parallax.forEach((el) => {
          const rect = el.parentElement!.getBoundingClientRect()
          const t = (rect.top + rect.height / 2 - vh / 2) / vh
          el.style.transform = `translate3d(0, ${t * -8}%, 0) scale(1.15)`
        })
    }

    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -90 } })
      const loop = (time: number) => {
        lenis!.raf(time)
        onFrame()
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    } else {
      onFrame()
      window.addEventListener("scroll", onFrame, { passive: true })
    }
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      lenis?.destroy()
      window.removeEventListener("scroll", onFrame)
    }
  }, [])
}
