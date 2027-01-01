/**
 * Core services and the extra care list.
 * The home page stacks the three service cards, then lists the extras with icons.
 */

import type { Service } from "@/content/types"

export const services: Service[] = [
  {
    n: "01",
    title: "Landscape design & installation",
    body: "Paths, beds, water features and shade, planned around how you actually live outside. We draw it, price it, then build it.",
    items: ["Site visit and measured plan", "Paths, edging and stonework", "Water features and lighting"],
    image: "/img/landscape.webp",
    alt: "A home garden with pale stepping stones through lawn, beds of lavender, croton and heliconia, and a stone water bowl",
  },
  {
    n: "02",
    title: "Lawn care & maintenance",
    body: "Mowing, edging, feeding and weed control on a schedule that fits the seasons, so the grass stays thick all year.",
    items: ["Weekly or fortnightly visits", "Feeding and weed control", "Aeration and repair"],
    image: "/img/lawn.webp",
    alt: "A freshly striped lawn meeting a clean border of marigolds and ferns, with a sprinkler in the morning sun",
  },
  {
    n: "03",
    title: "Garden design & planting",
    body: "Flower beds, kitchen gardens and pots, chosen for your light, your soil and our climate, then planted to last.",
    items: ["Plant selection for your light", "Kitchen and herb gardens", "Pots, balconies and courtyards"],
    image: "/img/planting.webp",
    alt: "Hands pressing soil around a young tomato plant in a raised bed beside basil, lettuce and peppers",
  },
]

export const extras = [
  "Irrigation",
  "Tree & shrub care",
  "Organic gardening",
  "Seasonal clean-ups",
  "Mulching",
  "Pots & balconies",
] as const
