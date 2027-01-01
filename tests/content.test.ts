/**
 * Checks that the content lists still have the shape the page expects.
 * A missing month or plan would leave a hole in the live layout.
 */

import { describe, expect, it } from "vitest"
import { audiences } from "@/content/audiences"
import { months } from "@/content/planting-guide"
import { plans, projects } from "@/content/plans"
import { extras, services } from "@/content/services"
import { navLinks } from "@/content/site"
import { visitNeeds } from "@/content/visit-form"

describe("content", () => {
  it("keeps twelve planting months in calendar order", () => {
    expect(months).toHaveLength(12)
    expect(months.map((month) => month.m)).toEqual([
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ])
  })

  it("keeps the three care plans, with Home featured", () => {
    expect(plans.map((plan) => plan.id)).toEqual(["pots", "home", "estate"])
    expect(plans.find((plan) => plan.id === "home")?.featured).toBe(true)
  })

  it("keeps the page lists the sections render", () => {
    expect(audiences).toHaveLength(4)
    expect(services).toHaveLength(3)
    expect(extras).toHaveLength(6)
    expect(projects).toHaveLength(3)
    expect(navLinks).toHaveLength(5)
    expect(visitNeeds).toHaveLength(5)
  })
})
