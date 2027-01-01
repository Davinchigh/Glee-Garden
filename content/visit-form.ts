/**
 * Copy and choices for the concept visit form.
 * The form never sends or stores a request. See lib/visit-request.ts.
 */

export const visitNeeds = [
  "A new garden",
  "Lawn care",
  "Planting & pots",
  "Regular care",
  "Not sure yet",
] as const

export const visitFormCopy = {
  firstName: "First name",
  email: "Email",
  needLegend: "I need help with",
  message: "Tell us about your space",
  messagePlaceholder: "Size, sun, and what you dream it could be",
  submit: "Request my free visit",
  privacy: "Concept site: this form doesn't send or save anything.",
  thanksTitle: "Lovely, thank you.",
  thanksBody:
    "This is a concept site, so nothing was sent. On the real site a gardener would call you back within a day.",
  startAgain: "Start again",
} as const
