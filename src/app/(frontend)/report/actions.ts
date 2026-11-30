'use server'

import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { isHttpMapLink } from '@/lib/map-links'

export type ReportFormState = {
  success: boolean
  message: string
  errors?: Record<string, string>
}

const clean = (formData: FormData, key: string, maxLength: number) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

const categories = ['food-safety', 'missed-pickup', 'location', 'conduct', 'account', 'other']

export async function submitReport(
  _previous: ReportFormState,
  formData: FormData,
): Promise<ReportFormState> {
  if (clean(formData, 'website', 200)) {
    return { success: true, message: 'Your report has been received.' }
  }

  const subject = clean(formData, 'subject', 140)
  const category = clean(formData, 'category', 30)
  const description = clean(formData, 'description', 2000)
  const contactEmail = clean(formData, 'contactEmail', 160).toLowerCase()
  const locationAddress = clean(formData, 'locationAddress', 500)
  const locationMapLink = clean(formData, 'locationMapLink', 1000)
  const latitudeValue = clean(formData, 'latitude', 30)
  const longitudeValue = clean(formData, 'longitude', 30)
  const latitude = latitudeValue ? Number(latitudeValue) : undefined
  const longitude = longitudeValue ? Number(longitudeValue) : undefined
  const user = await appAuth.currentUser()

  const errors: Record<string, string> = {}
  if (subject.length < 4) errors.subject = 'Add a short, clear subject.'
  if (!categories.includes(category)) errors.category = 'Choose a report category.'
  if (description.length < 10)
    errors.description = 'Describe what happened in a little more detail.'
  if (!user && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    errors.contactEmail = 'Enter an email so staff can follow up.'
  }
  if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    errors.contactEmail = 'Enter a valid email address.'
  }
  const hasOneCoordinate = latitude !== undefined || longitude !== undefined
  if (
    hasOneCoordinate &&
    (latitude === undefined ||
      longitude === undefined ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180)
  ) {
    errors.location = 'Please capture the location again.'
  }
  if (locationMapLink && !isHttpMapLink(locationMapLink)) {
    errors.locationMapLink = 'Enter a valid Google Maps or OpenStreetMap link.'
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, message: 'Please check the highlighted fields.', errors }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'reports',
      overrideAccess: false,
      user: user ?? undefined,
      data: {
        subject,
        category: category as 'food-safety',
        description,
        contactEmail: contactEmail || user?.email || undefined,
        locationAddress: locationAddress || undefined,
        locationMapLink: locationMapLink || undefined,
        latitude,
        longitude,
        status: 'open',
      },
    })
    return {
      success: true,
      message: 'Your report is with the Food Bridge team. We will review it as soon as possible.',
    }
  } catch {
    return {
      success: false,
      message: 'We could not send your report right now. Please try again.',
    }
  }
}
