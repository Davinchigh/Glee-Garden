/**
 * Shared shapes for the lists the page renders.
 * One type per record keeps content files and components in agreement.
 */

/** A nav or in-page link: visible label and hash target. */
export type NavLink = {
  label: string
  href: string
}

/** One of the four kinds of client the business is written for. */
export type Audience = {
  id: string
  title: string
  body: string
}

/** A core service card: number, copy, bullet list, and photo. */
export type Service = {
  n: string
  title: string
  body: string
  items: string[]
  image: string
  alt: string
}

/** Monthly care plan shown on the pricing section. */
export type Plan = {
  id: "pots" | "home" | "estate"
  name: string
  for: string
  price: number
  per: string
  visits: string
  includes: string[]
  featured?: boolean
}

/** One-off project with a typical price range. */
export type Project = {
  name: string
  range: string
  note: string
}

/** A short promise shown under the process steps. */
export type PromiseItem = {
  title: string
  body: string
}

/** One step in the three-step process. */
export type ProcessStep = {
  n: string
  title: string
  body: string
}

/** A gardener value on the about section. */
export type ValueItem = {
  title: string
  body: string
}

/** One month of the southern Ghana planting guide. */
export type PlantingMonth = {
  m: string
  season: string
  plant: string[]
  care: string
}

/** Plan builder space choice, mapped to a base care plan. */
export type Space = {
  id: "balcony" | "compound" | "grounds"
  label: string
  base: Plan["id"]
}

/** A garden need the visitor can toggle in the plan builder. */
export type Need = {
  id: "lawn" | "beds" | "veg" | "trees" | "water" | "pots"
  label: string
  add: number
  home: boolean
}

/** Slider limits for one plan builder space. */
export type SizeRange = {
  min: number
  max: number
  step: number
  start: number
}

/** Sun level used by the plan builder and the estimate. */
export type SunId = "full" | "part" | "shade"

/** Footer column: heading and the plain list of labels under it. */
export type FooterColumn = {
  heading: string
  items: string[]
}
