'use client'

import { useActionState } from 'react'
import { submitDonation, type DonationFormState } from './actions'
import { LocationPicker } from './LocationPicker'

const initialState: DonationFormState = {
  success: false,
  message: '',
}

const fieldClass =
  'mt-2 w-full rounded-xl border border-[#d9d8c9] bg-white px-4 py-3 text-[15px] text-[#19362f] outline-none transition placeholder:text-[#8b9288] focus:border-[#ef9f35] focus:ring-4 focus:ring-[#ef9f35]/15'

export function DonationForm() {
  const [state, formAction, pending] = useActionState(submitDonation, initialState)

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
        <h3 className="mt-3 font-serif text-3xl font-semibold text-[#153c30]">
          You just helped food travel further.
        </h3>
        <p className="mt-4 max-w-md text-base leading-7 text-[#607069]">{state.message}</p>
        <a
          className="mt-8 rounded-full bg-[#153c30] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1f5947]"
          href="/"
        >
          Back to Food Bridge
        </a>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      className="rounded-[28px] bg-white p-6 shadow-[0_24px_70px_rgba(21,60,48,0.12)] sm:p-9"
    >
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#da7d21]">
          Donation details
        </p>
        <h3 className="mt-2 font-serif text-3xl font-semibold text-[#153c30]">
          Tell us what’s available
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#6d756e]">
          A coordinator will confirm food safety, timing, and the best NGO match.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#24483e]">
          Your name
          <input className={fieldClass} name="donorName" placeholder="Full name" required />
          {state.errors?.donorName && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.donorName}</span>
          )}
        </label>
        <label className="text-sm font-semibold text-[#24483e]">
          Organisation <span className="font-normal text-[#7c877f]">(optional)</span>
          <input className={fieldClass} name="organizationName" placeholder="Business or group" />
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
          <input className={fieldClass} name="email" placeholder="you@example.org" type="email" />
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
          </label>
        </div>
        <label className="text-sm font-semibold text-[#24483e] sm:col-span-2">
          Ready for pickup
          <input className={fieldClass} name="pickupWindow" required type="datetime-local" />
          {state.errors?.pickupWindow && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.pickupWindow}</span>
          )}
        </label>
        <label className="text-sm font-semibold text-[#24483e] sm:col-span-2">
          Pickup address
          <textarea
            className={`${fieldClass} min-h-24 resize-y`}
            name="pickupAddress"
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
        disabled={pending}
        type="submit"
      >
        {pending ? 'Sending your offer…' : 'Offer this food'}
        {!pending && (
          <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
            <path
              d="M5 12h14m-5-5 5 5-5 5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        )}
      </button>
      <p className="mt-4 text-center text-xs leading-5 text-[#7c877f]">
        Please only offer fresh, safely stored food suitable for consumption.
      </p>
    </form>
  )
}
