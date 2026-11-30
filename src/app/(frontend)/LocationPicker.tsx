'use client'

import { useState } from 'react'

type LocationPickerProps = {
  latitudeName: string
  longitudeName: string
  mapLinkName: string
  label?: string
}

export function LocationPicker({
  latitudeName,
  longitudeName,
  mapLinkName,
  label = 'Pin this location',
}: LocationPickerProps) {
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [placeQuery, setPlaceQuery] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const searchUrl = placeQuery.trim()
    ? `https://www.openstreetmap.org/search?query=${encodeURIComponent(placeQuery.trim())}`
    : undefined

  const captureLocation = () => {
    if (!navigator.geolocation) {
      setStatus('Location services are not supported by this browser.')
      return
    }

    setLoading(true)
    setStatus('')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation({
          latitude: Number(coords.latitude.toFixed(6)),
          longitude: Number(coords.longitude.toFixed(6)),
        })
        setStatus('Location pinned successfully.')
        setLoading(false)
      },
      () => {
        setStatus('Location could not be captured. You can continue with the written address.')
        setLoading(false)
      },
      { enableHighAccuracy: true, maximumAge: 60000, timeout: 10000 },
    )
  }

  return (
    <div className="rounded-2xl border border-[#d9ded4] bg-[#f5f7f1] p-4">
      <input name={latitudeName} type="hidden" value={location?.latitude ?? ''} />
      <input name={longitudeName} type="hidden" value={location?.longitude ?? ''} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold text-[#24483e]">{label}</p>
          <p className="mt-1 text-xs leading-5 text-[#758078]">
            Uses your browser location and OpenStreetMap. No map API key is required.
          </p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-full bg-[#153c30] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#205c49] disabled:opacity-60"
          disabled={loading}
          onClick={captureLocation}
          type="button"
        >
          <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          {loading ? 'Finding location…' : location ? 'Update pin' : 'Use my location'}
        </button>
      </div>
      {status && (
        <p
          className={`mt-3 text-xs font-semibold ${location ? 'text-[#176548]' : 'text-[#9a5a1d]'}`}
          role="status"
        >
          {status}
        </p>
      )}
      {location && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs text-[#647169]">
          <span>
            {location.latitude}, {location.longitude}
          </span>
          <a
            className="font-extrabold text-[#176548] hover:underline"
            href={`https://www.openstreetmap.org/?mlat=${location.latitude}&mlon=${location.longitude}#map=17/${location.latitude}/${location.longitude}`}
            rel="noreferrer"
            target="_blank"
          >
            Preview map
          </a>
        </div>
      )}
      <div className="mt-4 border-t border-[#d9ded4] pt-4">
        <label className="text-xs font-bold text-[#24483e]">
          Search for a place
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              className="min-w-0 flex-1 rounded-xl border border-[#d9d8c9] bg-white px-3 py-2.5 text-sm text-[#19362f] outline-none transition placeholder:text-[#8b9288] focus:border-[#ef9f35] focus:ring-4 focus:ring-[#ef9f35]/15"
              onChange={(event) => setPlaceQuery(event.target.value)}
              placeholder="Area, landmark, or full address"
              type="search"
              value={placeQuery}
            />
            <a
              aria-disabled={!searchUrl}
              className={`inline-flex items-center justify-center rounded-full px-4 py-2.5 text-xs font-extrabold transition ${
                searchUrl
                  ? 'bg-white text-[#176548] ring-1 ring-[#cbd6cc] hover:bg-[#e9f2e8]'
                  : 'pointer-events-none bg-[#e5e8e2] text-[#909890]'
              }`}
              href={searchUrl}
              rel="noreferrer"
              target="_blank"
            >
              Search map
            </a>
          </div>
        </label>
        <label className="mt-4 block text-xs font-bold text-[#24483e]">
          Map link <span className="font-normal text-[#758078]">(optional)</span>
          <input
            className="mt-2 w-full rounded-xl border border-[#d9d8c9] bg-white px-3 py-2.5 text-sm text-[#19362f] outline-none transition placeholder:text-[#8b9288] focus:border-[#ef9f35] focus:ring-4 focus:ring-[#ef9f35]/15"
            name={mapLinkName}
            placeholder="Paste a Google Maps or OpenStreetMap link"
            type="url"
          />
        </label>
      </div>
    </div>
  )
}
