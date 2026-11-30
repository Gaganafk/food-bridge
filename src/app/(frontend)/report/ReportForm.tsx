'use client'

import { useActionState } from 'react'
import { LocationPicker } from '../LocationPicker'
import { submitReport, type ReportFormState } from './actions'

const initialState: ReportFormState = { success: false, message: '' }
const fieldClass =
  'mt-2 w-full rounded-xl border border-[#d9d8c9] bg-white px-4 py-3 text-[15px] text-[#19362f] outline-none transition placeholder:text-[#8b9288] focus:border-[#ef9f35] focus:ring-4 focus:ring-[#ef9f35]/15'

export function ReportForm() {
  const [state, action, pending] = useActionState(submitReport, initialState)

  if (state.success) {
    return (
      <div
        className="flex min-h-[580px] flex-col items-center justify-center rounded-[28px] bg-white p-8 text-center shadow-[0_24px_70px_rgba(21,60,48,0.12)]"
        role="status"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e2f2df] text-[#176548]">
          <svg aria-hidden="true" className="h-8 w-8" fill="none" viewBox="0 0 24 24">
            <path
              d="m5 12 4.25 4.25L19 6.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
            />
          </svg>
        </div>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-[#ca731c]">
          Report received
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#153c30]">
          Thank you for speaking up.
        </h2>
        <p className="mt-4 max-w-md text-base leading-7 text-[#667169]">{state.message}</p>
        <a
          className="mt-8 rounded-full bg-[#153c30] px-6 py-3 text-sm font-bold text-white"
          href="/"
        >
          Back to Food Bridge
        </a>
      </div>
    )
  }

  return (
    <form
      action={action}
      className="rounded-[28px] bg-[#f8f6ed] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.16)] sm:p-9"
    >
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ca731c]">
        Private staff report
      </p>
      <h2 className="mt-3 font-serif text-3xl font-semibold text-[#153c30]">
        Tell us what happened
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#667169]">
        Reports are visible only to Food Bridge administrators.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-bold text-[#294b41] sm:col-span-2">
          Report category
          <select className={fieldClass} defaultValue="" name="category" required>
            <option disabled value="">
              Choose a category
            </option>
            <option value="food-safety">Food safety concern</option>
            <option value="missed-pickup">Missed or delayed pickup</option>
            <option value="location">Incorrect pickup or drop location</option>
            <option value="conduct">Message or user conduct</option>
            <option value="account">Account or login issue</option>
            <option value="other">Other</option>
          </select>
          {state.errors?.category && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.category}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41] sm:col-span-2">
          Subject
          <input className={fieldClass} name="subject" placeholder="A short summary" required />
          {state.errors?.subject && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.subject}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41] sm:col-span-2">
          What happened?
          <textarea
            className={`${fieldClass} min-h-32 resize-y`}
            name="description"
            placeholder="Include timing, people involved, and what support you need."
            required
          />
          {state.errors?.description && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.description}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41] sm:col-span-2">
          Contact email
          <input
            className={fieldClass}
            name="contactEmail"
            placeholder="you@example.org"
            type="email"
          />
          <span className="mt-1 block text-xs font-normal text-[#7b857e]">
            Required when you are not signed in.
          </span>
          {state.errors?.contactEmail && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.contactEmail}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41] sm:col-span-2">
          Related location <span className="font-normal text-[#7b857e]">(optional)</span>
          <textarea
            className={`${fieldClass} min-h-20 resize-y`}
            name="locationAddress"
            placeholder="Pickup or drop address"
          />
        </label>
        <div className="sm:col-span-2">
          <LocationPicker
            label="Pin the location involved"
            latitudeName="latitude"
            longitudeName="longitude"
            mapLinkName="locationMapLink"
          />
          {state.errors?.location && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.location}</span>
          )}
          {state.errors?.locationMapLink && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.locationMapLink}</span>
          )}
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input autoComplete="off" name="website" tabIndex={-1} />
        </label>
      </div>
      {state.message && (
        <p className="mt-5 rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900" role="alert">
          {state.message}
        </p>
      )}
      <button
        className="mt-6 w-full rounded-full bg-[#ef9f35] px-6 py-4 text-sm font-extrabold text-[#153c30] transition hover:bg-[#ffc16a] disabled:opacity-60"
        disabled={pending}
      >
        {pending ? 'Sending report…' : 'Submit report'}
      </button>
    </form>
  )
}
