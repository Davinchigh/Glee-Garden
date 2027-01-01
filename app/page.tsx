/**
 * Home page. Lists the site sections in order and leaves copy, state, and layout to those pieces.
 */

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { SiteMotion } from "@/components/layout/site-motion"
import { About } from "@/components/sections/about"
import { Audiences } from "@/components/sections/audiences"
import { Guide } from "@/components/sections/guide"
import { Hero } from "@/components/sections/hero"
import { Marquee } from "@/components/sections/marquee"
import { PlanBuilderSection } from "@/components/sections/plan-builder-section"
import { Plans } from "@/components/sections/plans"
import { Process } from "@/components/sections/process"
import { QuoteBand } from "@/components/sections/quote-band"
import { Services } from "@/components/sections/services"
import { Statement } from "@/components/sections/statement"
import { Visit } from "@/components/sections/visit"

/** Single marketing page for the Glee Garden concept site. */
export default function Home() {
  return (
    <div id="top">
      <SiteMotion />
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Statement />
        <Audiences />
        <Services />
        <PlanBuilderSection />
        <Plans />
        <QuoteBand />
        <Process />
        <About />
        <Guide />
        <Visit />
      </main>
      <Footer />
    </div>
  )
}
