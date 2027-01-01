/**
 * Page-level copy: brand, navigation, hero, marquee, statement, and footer.
 * Sections read these strings so the home page file stays a list of sections.
 */

import type { FooterColumn, NavLink } from "@/content/types"

export const brand = {
  name: "Glee Garden",
  locale: "en-GH",
  title: "Glee Garden | Gardening in your home, made joyful",
  description:
    "Landscape design, lawn care and planting for homes in Accra. A concept brand and website by Benedict Frimpong Boateng.",
  openGraphTitle: "Glee Garden",
  openGraphDescription: "Gardening in your home, made joyful.",
  openGraphImage: "/img/hero.webp",
  themeColor: "#FFFFFF",
} as const

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Build a plan", href: "#build" },
  { label: "Plans", href: "#plans" },
  { label: "Guide", href: "#guide" },
  { label: "About", href: "#about" },
]

export const hero = {
  kickerVisit: "Book a free garden visit",
  servicesCta: "Our services",
  lead: "Garden design and monthly garden care for homes, balconies, businesses and estates in Accra. One team, from the first sketch to the weekly trim.",
  image: "/img/hero.webp",
  imageAlt:
    "A sunlit home garden patio with potted monstera, bird of paradise and ferns against a cream wall, bougainvillea and a wooden bench",
  badgeTitle: "Your first visit is free",
  badgeBody: "45 minutes, no obligation",
} as const

/** Words that scroll in the band under the hero. Core services first, then extras. */
export const marqueeLead = ["Landscaping", "Lawn care", "Planting"] as const

export const statement = {
  kicker: "Glee Garden, Accra",
  text: "We design, plant and care for gardens across Accra, from a balcony of pots to a whole compound. You enjoy it. We keep it growing.",
} as const

export const quoteBand = {
  image: "/img/landscape.webp",
  quote: "A garden should feel like the best room in the house.",
} as const

export const about = {
  kicker: "Meet your gardener",
  name: "Gordin Grey,",
  role: "senior gardener",
  image: "/img/gardener.webp",
  imageAlt:
    "A smiling gardener in a sage linen shirt and canvas apron repotting a monstera into a terracotta pot",
  body: "A beautiful garden is more than plants and flowers. It's where families gather, memories are made and nature does its quiet work. Whether you want expert landscaping, routine care or a complete transformation, we bring the idea to life and keep it thriving.",
} as const

export const visitSection = {
  kicker: "Get started",
  lead: "Tell us a little about your space. A gardener calls you back within a day to find a time that suits you.",
} as const

export const footer = {
  tagline: "Bringing nature closer to you, one garden at a time.",
  wordmark: "Glee Garden",
  legal:
    "© 2026 Glee Garden. A concept brand, logo and website designed by Benedict Frimpong Boateng. Photos are AI-generated, the gardener is fictional, and prices are indicative concept prices.",
  columns: [
    {
      heading: "Services",
      items: ["Landscaping", "Lawn care", "Garden design", "Planting", "Installations"],
    },
    {
      heading: "Care",
      items: ["Irrigation", "Tree & shrub care", "Organic gardening", "Seasonal clean-ups", "Mulching"],
    },
    {
      heading: "Explore",
      items: ["Build your plan", "Care plans", "Process", "Planting guide", "Book a visit"],
    },
  ] satisfies FooterColumn[],
} as const

export const sectionCopy = {
  audiencesTitle: "Who we garden for",
  audiencesLead: "Four kinds of client, one way of working: visit first, fixed price, then steady care.",
  servicesTitleLead: "Everything a garden needs,",
  servicesTitleAccent: "nothing it doesn't.",
  servicesLead: "Three core services, and the care around them. Mix and match, or let us look after all of it.",
  buildTitleLead: "Build your garden,",
  buildTitleAccent: "see your plan.",
  buildLead: "Tell us about your space and watch it grow. You get the plan that fits and a rough monthly price.",
  plansTitleLead: "Care plans,",
  plansTitleAccent: "month to month.",
  plansLead: "One monthly price for steady care. No contract: pause or stop with a message.",
  projectsKicker: "One-off projects",
  projectsLead: "Fixed quotes after the free visit. Typical ranges, so you know roughly where you stand:",
  pricesNote: "Concept prices for a business plan, in Ghana cedis. Not a quote.",
  processKicker: "How it works",
  processTitleLead: "Three steps,",
  processTitleAccent: "no surprises.",
  guideTitleLead: "What should I plant",
  guideTitleAccent: "this month?",
  guideLead: "Pick a month for what to sow, and one thing to do for the garden you already have.",
  visitTitleLead: "Book a free",
  visitTitleAccent: "garden visit.",
} as const
