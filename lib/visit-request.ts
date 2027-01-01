/**
 * Visit form action for the concept site.
 * A real booking service would send the request from here. This version records nothing.
 */

export type VisitRequest = {
  name: string
  email: string
  need: string
  message: string
}

export type VisitRequestResult = {
  ok: true
  stored: false
}

/**
 * Accepts a visit request and returns a success result without sending or saving it.
 * The form uses this so submit handling stays out of the markup.
 */
export function submitVisitRequest(_request: VisitRequest): VisitRequestResult {
  return { ok: true, stored: false }
}
