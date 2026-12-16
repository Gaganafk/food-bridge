'use client'

import Link from 'next/link'
import { startTransition, useActionState, useEffect, useRef, useState } from 'react'
import { submitDonation, type DonationFormState } from './actions'
import { LocationPicker } from './LocationPicker'

const initialState: DonationFormState = {
  success: false,
  message: '',
}

const fieldClass =
  'mt-2 w-full rounded-xl border border-[#d9d8c9] bg-white px-4 py-3 text-[15px] text-[#19362f] outline-none transition placeholder:text-[#8b9288] focus:border-[#ef9f35] focus:ring-4 focus:ring-[#ef9f35]/15'

export function DonationForm() {
  const [version, setVersion] = useState(0)
  return <DonationEntry key={version} onReset={() => setVersion((value) => value + 1)} />
}

function DonationEntry({ onReset }: { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(submitDonation, initialState)
  const [review, setReview] = useState<{ data: FormData; rows: [string, string][] } | null>(null)
  const [localError, setLocalError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [review, state])

  if (state.success) {
    return (
      <div
        className="flex min-h-[540px] flex-col items-center justify-center rounded-[28px] bg-white p-8 text-center shadow-[0_24px_70px_rgba(21,60,48,0.12)]"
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
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-[#da7d21]">
          Offer received
        </p>
        <h3 ref={heading} tabIndex={-1} className="mt-3 font-serif text-3xl font-semibold text-[#153c30]">
          Your food offer is in.
        </h3>
        <p className="mt-4 max-w-md text-base leading-7 text-[#607069]">{state.message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {state.tracked && <Link className="rounded-full bg-[#153c30] px-6 py-3 text-sm font-bold text-white" href="/donations">Track my offers</Link>}
          <button className="rounded-full border border-[#b7c7ba] px-6 py-3 text-sm font-bold text-[#153c30]" type="button" onClick={onReset}>Make another offer</button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-[28px] bg-white p-6 text-[#153c30] shadow-[0_24px_70px_rgba(21,60,48,0.12)] sm:p-9">
      <ol aria-label="Donation steps" className="mb-7 grid grid-cols-2 gap-3 text-sm font-bold">
        {['1. Offer details', '2. Review & send'].map((label, index) => (
          <li key={label} aria-current={index === Number(Boolean(review)) ? 'step' : undefined} className={index === Number(Boolean(review)) ? 'rounded-xl bg-[#153c30] p-3 text-white' : 'rounded-xl bg-[#edf1e8] p-3'}>{label}</li>
        ))}
      </ol>
      <form
        hidden={Boolean(review)}
        method="post"
        onSubmit={(event) => {
          event.preventDefault()
          const form = event.currentTarget
          const data = new FormData(form)
          const value = (key: string) => String(data.get(key) ?? '').trim()
          const option = (key: string) =>
            (form.elements.namedItem(key) as HTMLSelectElement).selectedOptions[0]?.text ?? ''
          const pickup = new Date(value('pickupWindow'))
          if (!Number.isFinite(pickup.getTime()) || pickup.getTime() <= Date.now()) {
            setLocalError('Choose a future pickup time.')
            ;(form.elements.namedItem('pickupWindow') as HTMLInputElement).focus()
            return
          }
          data.set('pickupWindow', pickup.toISOString())
          setLocalError('')
          moved.current = true
          setReview({
            data,
            rows: [
              ['Food', `${option('foodType')} · ${value('quantity')} ${option('quantityUnit').toLowerCase()}`],
              ['Ready for pickup', new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(pickup)],
              ['Pickup address', value('pickupAddress')],
              ['Map details', [value('pickupLatitude') && `${value('pickupLatitude')}, ${value('pickupLongitude')}`, value('pickupMapLink')].filter(Boolean).join(' · ') || 'Written address only'],
              ['Donor', [value('donorName'), value('organizationName'), option('donorType')].filter(Boolean).join(' · ')],
              ['Contact', [value('phone'), value('email')].filter(Boolean).join(' · ')],
              ['Handling notes', value('notes') || 'None provided'],
            ],
          })
        }}
      >
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#da7d21]">
          Donation details
        </p>
        <h3 ref={review ? undefined : heading} tabIndex={-1} className="mt-2 font-serif text-3xl font-semibold text-[#153c30]">
          Tell us what’s available
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#6d756e]">
          A coordinator will confirm food safety, timing, and the best NGO match.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#24483e]">
          Your name
          <input className={fieldClass} name="donorName" autoComplete="name" maxLength={100} minLength={2} placeholder="Full name" required />
          {state.errors?.donorName && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.donorName}</span>
          )}
        </label>
        <label className="text-sm font-semibold text-[#24483e]">
          Organisation <span className="font-normal text-[#7c877f]">(optional)</span>
          <input className={fieldClass} name="organizationName" autoComplete="organization" maxLength={120} placeholder="Business or group" />
        </label>
        <label className="text-sm font-semibold text-[#24483e]">
          I’m donating as
          <select className={fieldClass} defaultValue="" name="donorType" required>
            <option disabled value="">
              Select donor type
            </option>
            <option value="restaurant">Restaurant or café</option>
            <option value="grocery">Grocery or retailer</option>
            <option value="caterer">Caterer or event</option>
            <option value="household">Household</option>
            <option value="community">Community group</option>
          </select>
          {state.errors?.donorType && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.donorType}</span>
          )}
        </label>
        <label className="text-sm font-semibold text-[#24483e]">
          Phone number
          <input
            className={fieldClass}
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            name="phone"
            placeholder="+91 98765 43210"
            required
          />
          {state.errors?.phone && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.phone}</span>
          )}
        </label>
        <label className="text-sm font-semibold text-[#24483e] sm:col-span-2">
          Email <span className="font-normal text-[#7c877f]">(optional)</span>
          <input className={fieldClass} name="email" autoComplete="email" maxLength={160} placeholder="you@example.org" type="email" />
          {state.errors?.email && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.email}</span>
          )}
        </label>
        <label className="text-sm font-semibold text-[#24483e]">
          Food type
          <select className={fieldClass} defaultValue="" name="foodType" required>
            <option disabled value="">
              Select food type
            </option>
            <option value="cooked-meals">Cooked meals</option>
            <option value="fresh-produce">Fresh produce</option>
            <option value="bakery">Bakery items</option>
            <option value="groceries">Packaged groceries</option>
            <option value="mixed">Mixed food</option>
          </select>
          {state.errors?.foodType && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.foodType}</span>
          )}
        </label>
        <div className="grid grid-cols-[1fr_1.2fr] gap-3">
          <label className="text-sm font-semibold text-[#24483e]">
            Quantity
            <input
              className={fieldClass}
              min="1"
              max="100000"
              step="any"
              name="quantity"
              placeholder="50"
              required
              type="number"
            />
            {state.errors?.quantity && (
              <span className="mt-1 block text-xs text-red-700">{state.errors.quantity}</span>
            )}
          </label>
          <label className="text-sm font-semibold text-[#24483e]">
            Unit
            <select className={fieldClass} defaultValue="meals" name="quantityUnit">
              <option value="meals">Meals</option>
              <option value="kg">Kilograms</option>
              <option value="boxes">Boxes</option>
              <option value="trays">Trays</option>
            </select>
            {state.errors?.quantityUnit && <span className="mt-1 block text-sm text-red-700">{state.errors.quantityUnit}</span>}
          </label>
        </div>
        <label className="text-sm font-semibold text-[#24483e] sm:col-span-2">
          Ready for pickup
          <input className={fieldClass} name="pickupWindow" required type="datetime-local" />
          <span className="mt-1 block font-normal">Use the local time shown on this device.</span>
          {localError && <span className="mt-1 block text-sm text-red-700" role="alert">{localError}</span>}
          {state.errors?.pickupWindow && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.pickupWindow}</span>
          )}
        </label>
        <label className="text-sm font-semibold text-[#24483e] sm:col-span-2">
          Pickup address
          <textarea
            className={`${fieldClass} min-h-24 resize-y`}
            name="pickupAddress"
            minLength={8}
            maxLength={500}
            placeholder="Street, area, city, and a nearby landmark"
            required
          />
          {state.errors?.pickupAddress && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.pickupAddress}</span>
          )}
        </label>
        <div className="sm:col-span-2">
          <LocationPicker
            label="Pin the pickup point"
            latitudeName="pickupLatitude"
            longitudeName="pickupLongitude"
            mapLinkName="pickupMapLink"
          />
          {state.errors?.pickupLocation && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.pickupLocation}</span>
          )}
          {state.errors?.pickupMapLink && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.pickupMapLink}</span>
          )}
        </div>
        <label className="text-sm font-semibold text-[#24483e] sm:col-span-2">
          Anything we should know? <span className="font-normal text-[#7c877f]">(optional)</span>
          <textarea
            className={`${fieldClass} min-h-20 resize-y`}
            name="notes"
            maxLength={800}
            placeholder="Packaging, storage, allergens, or access instructions"
          />
        </label>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input autoComplete="off" name="website" tabIndex={-1} />
        </label>
      </div>

      {state.message && (
        <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {state.message}
        </p>
      )}

      <button
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#ef9f35] px-6 py-4 text-sm font-extrabold text-[#17392f] transition hover:bg-[#f5b454] disabled:cursor-wait disabled:opacity-60"
        type="submit"
      >
        Review my offer
          <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
            <path
              d="M5 12h14m-5-5 5 5-5 5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
      </button>
      <p className="mt-4 text-center text-sm leading-5 text-[#536259]">
        Please only offer fresh, safely stored food suitable for consumption.
      </p>
      </form>
      {review && (
        <form method="post" onSubmit={(event) => {
          event.preventDefault()
          if (pending) return
          review.data.set('safetyConfirmed', 'on')
          startTransition(() => formAction(review.data))
        }}>
          <h3 ref={heading} tabIndex={-1} className="font-serif text-3xl font-semibold">Review your offer</h3>
          <p className="mt-2 text-sm leading-6">Check these details before sending them to the Food Bridge team.</p>
          <dl className="mt-5 grid gap-4 rounded-2xl bg-[#f4f6ef] p-5 sm:grid-cols-2">
            {review.rows.map(([label, value]) => (
              <div key={label} className="min-w-0 text-sm">
                <dt className="font-bold">{label}</dt>
                <dd className="mt-1 whitespace-pre-wrap break-words text-[#44574e]">{value}</dd>
              </div>
            ))}
          </dl>
          <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
            <input className="size-5 shrink-0 accent-[#176548]" type="checkbox" required disabled={pending} />
            I confirm the food is fresh, safely stored, and suitable to donate.
          </label>
          {state.message && (
            <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800" role="alert">
              {state.errors ? `${Object.values(state.errors).join(' ')} Use Edit details to make changes.` : state.message}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="min-h-11 rounded-full border border-[#b7c7ba] px-5 text-sm font-bold disabled:opacity-60" type="button" disabled={pending} onClick={() => setReview(null)}>Edit details</button>
            <button className="min-h-11 rounded-full bg-[#ef9f35] px-6 text-sm font-extrabold hover:bg-[#ffc875] disabled:opacity-60" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send food offer'}</button>
          </div>
        </form>
      )}
    </div>
  )
}
