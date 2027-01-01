/**
 * How a job runs, and the four values on the about section.
 */

import type { ProcessStep, ValueItem } from "@/content/types"

export const steps: ProcessStep[] = [
  {
    n: "01",
    title: "We visit",
    body: "A free 45 minute walk round your space. We look at light, soil and drainage, and listen to what you want from it.",
  },
  {
    n: "02",
    title: "We plan",
    body: "Within a week you get a simple plan with plants, costs and a timeline. Nothing starts until you say yes.",
  },
  {
    n: "03",
    title: "It grows",
    body: "We plant, then keep it thriving with visits that fit your budget. You get the joy, we get our hands dirty.",
  },
]

export const values: ValueItem[] = [
  { title: "Expertise", body: "Trained gardeners who know what grows here." },
  { title: "Made for you", body: "No templates. Every garden starts from your space." },
  { title: "Sustainable", body: "Compost, mulch and smart watering by default." },
  { title: "Fair prices", body: "Clear quotes, no surprises at the end." },
]
