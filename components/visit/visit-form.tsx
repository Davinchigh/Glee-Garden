"use client"

/**
 * Concept booking form. It never sends or stores anything, and says so.
 * Submit handling lives in useVisitForm.
 */

import { visitFormCopy, visitNeeds } from "@/content/visit-form"
import { useVisitForm } from "@/hooks/use-visit-form"

const field =
  "peer mt-1 block w-full border-0 border-b border-white/25 bg-transparent px-0 pb-3 pt-2 text-lg text-white placeholder:text-white/40 focus:border-white focus:outline-none focus:ring-0"

/** Visit form, or the thank-you message after a concept submit. */
export function VisitForm() {
  const { done, onSubmit, startAgain } = useVisitForm()

  if (done)
    return (
      <div role="status" className="py-10">
        <p className="font-serif text-5xl italic text-white">{visitFormCopy.thanksTitle}</p>
        <p className="mt-4 max-w-md text-white/75">{visitFormCopy.thanksBody}</p>
        <button type="button" className="btn mt-8 border border-white/30 text-white hover:bg-white hover:text-ink" onClick={startAgain}>
          {visitFormCopy.startAgain}
        </button>
      </div>
    )

  return (
    <form onSubmit={onSubmit} className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="text-sm text-white/70">
          {visitFormCopy.firstName}
          <input name="name" autoComplete="given-name" required className={field} />
        </label>
        <label className="text-sm text-white/70">
          {visitFormCopy.email}
          <input name="email" type="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <fieldset>
        <legend className="text-sm text-white/70">{visitFormCopy.needLegend}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {visitNeeds.map((option, index) => (
            <label key={option} className="cursor-pointer">
              <input type="radio" name="need" value={option} defaultChecked={index === 0} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-[15px] text-white/85 transition-colors duration-300 hover:border-white/60 peer-checked:border-white peer-checked:bg-white peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="text-sm text-white/70">
        {visitFormCopy.message}
        <textarea name="message" rows={3} placeholder={visitFormCopy.messagePlaceholder} className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn bg-white text-ink hover:bg-sage">{visitFormCopy.submit}</button>
        <p className="text-sm text-white/60">{visitFormCopy.privacy}</p>
      </div>
    </form>
  )
}
