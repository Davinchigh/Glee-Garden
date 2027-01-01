/**
 * Monthly care plans and one-off project ranges.
 * Prices are indicative concept prices for a business plan, not quotes.
 */

import type { Plan, Project } from "@/content/types"

export type { Plan }

export const plans: Plan[] = [
  {
    id: "pots",
    name: "Pots",
    for: "Balconies, terraces and indoor plants",
    price: 350,
    per: "a month",
    visits: "2 visits a month",
    includes: ["Watering checks, feeding and pruning", "Repotting when roots outgrow a pot", "Swap any plant that fails, free"],
  },
  {
    id: "home",
    name: "Home",
    for: "A family compound with lawn and beds",
    price: 900,
    per: "a month",
    visits: "Weekly visits",
    includes: ["Mowing, edging and weeding", "Feeding, pruning and pest checks", "Rainy and dry season changeovers", "Plant clinic on WhatsApp"],
    featured: true,
  },
  {
    id: "estate",
    name: "Estate",
    for: "Large grounds, estates and businesses",
    price: 2800,
    per: "a month, from",
    visits: "Two visits a week",
    includes: ["A named lead gardener", "Irrigation checks and repairs", "A short photo report after each visit", "Seasonal colour planting"],
  },
]

export const projects: Project[] = [
  { name: "Balcony makeover", range: "GH₵ 1,500 – 4,000", note: "Pots, soil, plants and setup" },
  { name: "New lawn", range: "GH₵ 25 – 45 per m²", note: "Levelling, soil and grass" },
  { name: "Garden redesign", range: "GH₵ 8,000 – 30,000", note: "Plan, beds, paths and planting" },
]
