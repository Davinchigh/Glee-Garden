"use client"

/**
 * Submit state for the concept visit form.
 * A successful submit only flips the thank-you view. Nothing is sent.
 */

import { useState, type FormEvent } from "react"
import { submitVisitRequest } from "@/lib/visit-request"

/**
 * Tracks whether the visitor has submitted the form, and handles submit and reset.
 * Field values are read from the form so the thank-you path stays the same as before.
 */
export function useVisitForm() {
  const [done, setDone] = useState(false)

  /** Prevents a real navigation, records the concept submit, and shows the thank-you message. */
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    submitVisitRequest({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      need: String(data.get("need") ?? ""),
      message: String(data.get("message") ?? ""),
    })
    setDone(true)
  }

  /** Returns the visitor to a blank form after the thank-you message. */
  const startAgain = () => setDone(false)

  return { done, onSubmit, startAgain }
}
