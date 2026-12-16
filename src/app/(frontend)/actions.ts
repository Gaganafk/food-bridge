'use server'

import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { isHttpMapLink } from '@/lib/map-links'

export type DonationFormState = {
  success: boolean
  message: string
  errors?: Record<string, string>
  tracked?: boolean
}

const text = (formData: FormData, key: string, maxLength: number) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

const allowedDonorTypes = ['restaurant', 'grocery', 'caterer', 'household', 'community']
const allowedFoodTypes = ['cooked-meals', 'fresh-produce', 'bakery', 'groceries', 'mixed']
const allowedUnits = ['meals', 'kg', 'boxes', 'trays']

export async function submitDonation(
  _previousState: DonationFormState,
  formData: FormData,
): Promise<DonationFormState> {
  if (text(formData, 'website', 200)) {
    return { success: true, message: 'Thank you. Your offer has been received.' }
  }

  const donorName = text(formData, 'donorName', 100)
  const organizationName = text(formData, 'organizationName', 120)
  const donorType = text(formData, 'donorType', 30)
  const phone = text(formData, 'phone', 30)
  const email = text(formData, 'email', 160)
  const foodType = text(formData, 'foodType', 30)
  const quantityUnit = text(formData, 'quantityUnit', 20)
  const pickupAddress = text(formData, 'pickupAddress', 500)
  const pickupLatitudeValue = text(formData, 'pickupLatitude', 30)
  const pickupLongitudeValue = text(formData, 'pickupLongitude', 30)
  const pickupMapLink = text(formData, 'pickupMapLink', 1000)
  const pickupLatitude = pickupLatitudeValue ? Number(pickupLatitudeValue) : undefined
  const pickupLongitude = pickupLongitudeValue ? Number(pickupLongitudeValue) : undefined
  const notes = text(formData, 'notes', 800)
  const quantity = Number(formData.get('quantity'))
  const pickupWindowValue = text(formData, 'pickupWindow', 50)
  const pickupWindow = new Date(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(pickupWindowValue)
      ? pickupWindowValue
      : '',
  )

  const errors: Record<string, string> = {}
  if (donorName.length < 2) errors.donorName = 'Please enter your name.'
  if (!allowedDonorTypes.includes(donorType)) errors.donorType = 'Choose a donor type.'
  if (!/^[+\d][\d\s()-]{6,29}$/.test(phone)) errors.phone = 'Enter a valid phone number.'
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email.'
  if (!allowedFoodTypes.includes(foodType)) errors.foodType = 'Choose a food type.'
  if (!Number.isFinite(quantity) || quantity < 1 || quantity > 100000) {
    errors.quantity = 'Enter a quantity between 1 and 100,000.'
  }
  if (!allowedUnits.includes(quantityUnit)) errors.quantityUnit = 'Choose a unit.'
  if (Number.isNaN(pickupWindow.getTime()) || pickupWindow.getTime() < Date.now() - 300000) {
    errors.pickupWindow = 'Choose a future pickup time.'
  }
  if (pickupAddress.length < 8) errors.pickupAddress = 'Enter the full pickup address.'
  const hasOneCoordinate = pickupLatitude !== undefined || pickupLongitude !== undefined
  if (
    hasOneCoordinate &&
    (pickupLatitude === undefined ||
      pickupLongitude === undefined ||
      !Number.isFinite(pickupLatitude) ||
      !Number.isFinite(pickupLongitude) ||
      pickupLatitude < -90 ||
      pickupLatitude > 90 ||
      pickupLongitude < -180 ||
      pickupLongitude > 180)
  ) {
    errors.pickupLocation = 'Please capture the location again.'
  }
  if (pickupMapLink && !isHttpMapLink(pickupMapLink)) {
    errors.pickupMapLink = 'Enter a valid Google Maps or OpenStreetMap link.'
  }
  if (formData.get('safetyConfirmed') !== 'on') {
    errors.safetyConfirmed = 'Confirm the food is safe to donate before sending.'
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: 'Please check the highlighted fields.',
      errors,
    }
  }

  try {
    const payload = await getPayload({ config })
    const user = await appAuth.currentUser()
    await payload.create({
      collection: 'food-donations',
      overrideAccess: false,
      user: user ?? undefined,
      data: {
        donorName,
        organizationName: organizationName || undefined,
        donorType: donorType as 'restaurant',
        phone,
        email: email || undefined,
        foodType: foodType as 'cooked-meals',
        quantity,
        quantityUnit: quantityUnit as 'meals',
        pickupWindow: pickupWindow.toISOString(),
        pickupAddress,
        pickupLatitude,
        pickupLongitude,
        pickupMapLink: pickupMapLink || undefined,
        notes: notes || undefined,
        status: 'new',
      },
    })

    return {
      success: true,
      message: 'Your offer has been saved for staff review. No pickup has been scheduled yet.',
      tracked: user?.role === 'donor' && user.status === 'active',
    }
  } catch {
    return {
      success: false,
      message: 'We could not submit your offer right now. Please try again in a moment.',
    }
  }
}
