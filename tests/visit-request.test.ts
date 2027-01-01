/**
 * Tests for the concept visit request.
 * The form may look successful, but the handler must not claim that anything was stored.
 */

import { describe, expect, it } from "vitest"
import { submitVisitRequest } from "@/lib/visit-request"

describe("submitVisitRequest", () => {
  it("accepts a request without storing it", () => {
    const result = submitVisitRequest({
      name: "Ama",
      email: "ama@example.com",
      need: "Lawn care",
      message: "A small compound",
    })
    expect(result).toEqual({ ok: true, stored: false })
  })
})
