import type { CollectionConfig } from 'payload'
import { validateMapLink } from '@/lib/map-links'

const staffOnly = ({ req }: { req: { user?: { collection?: string } | null } }) =>
  req.user?.collection === 'admins'

export const FoodDonations: CollectionConfig = {
  slug: 'food-donations',
  admin: {
    useAsTitle: 'donorName',
    defaultColumns: ['donorName', 'foodType', 'quantity', 'status', 'pickupWindow'],
    group: 'Food rescue',
  },
  access: {
    create: () => true,
    read: ({ req }) => {
      if (staffOnly({ req })) return true
      const user = req.user
      if (user?.collection !== 'users' || user.role !== 'donor' || user.status !== 'active') {
        return false
      }
      return { donorAccount: { equals: user.id } }
    },
    update: staffOnly,
    delete: staffOnly,
  },
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (operation === 'create' && data) {
          data.status = 'new'
          data.matchedNgo = null
          data.internalNotes = null
          data.dropAddress = null
          data.dropLatitude = null
          data.dropLongitude = null
          data.dropMapLink = null
        }
        return data
      },
    ],
    beforeChange: [
      ({ data, operation, req }) => {
        if (operation === 'create') {
          const user = req.user
          data.donorAccount =
            user?.collection === 'users' && user.role === 'donor' && user.status === 'active'
              ? user.id
              : null
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'donorName',
      type: 'text',
      required: true,
      maxLength: 100,
    },
    {
      name: 'organizationName',
      type: 'text',
      maxLength: 120,
    },
    {
      name: 'donorType',
      type: 'select',
      required: true,
      options: [
        { label: 'Restaurant or café', value: 'restaurant' },
        { label: 'Grocery or retailer', value: 'grocery' },
        { label: 'Caterer or event', value: 'caterer' },
        { label: 'Household', value: 'household' },
        { label: 'Community group', value: 'community' },
      ],
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      maxLength: 30,
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'foodType',
      type: 'select',
      required: true,
      options: [
        { label: 'Cooked meals', value: 'cooked-meals' },
        { label: 'Fresh produce', value: 'fresh-produce' },
        { label: 'Bakery items', value: 'bakery' },
        { label: 'Packaged groceries', value: 'groceries' },
        { label: 'Mixed food', value: 'mixed' },
      ],
    },
    {
      name: 'quantity',
      type: 'number',
      required: true,
      min: 1,
      max: 100000,
    },
    {
      name: 'quantityUnit',
      type: 'select',
      required: true,
      options: [
        { label: 'Meals', value: 'meals' },
        { label: 'Kilograms', value: 'kg' },
        { label: 'Boxes', value: 'boxes' },
        { label: 'Trays', value: 'trays' },
      ],
    },
    {
      name: 'pickupWindow',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'pickupAddress',
      type: 'textarea',
      required: true,
      maxLength: 500,
    },
    {
      name: 'pickupLatitude',
      type: 'number',
      min: -90,
      max: 90,
      admin: {
        description: 'Optional GPS latitude captured from the donor.',
      },
    },
    {
      name: 'pickupLongitude',
      type: 'number',
      min: -180,
      max: 180,
      admin: {
        description: 'Optional GPS longitude captured from the donor.',
      },
    },
    {
      name: 'pickupMapLink',
      type: 'text',
      maxLength: 1000,
      validate: validateMapLink,
      admin: {
        description: 'Optional Google Maps or OpenStreetMap link supplied by the donor.',
      },
    },
    {
      name: 'dropAddress',
      type: 'textarea',
      maxLength: 500,
      access: {
        create: staffOnly,
        update: staffOnly,
      },
      admin: {
        description: 'Confirmed NGO or community drop-off location.',
      },
    },
    {
      name: 'dropLatitude',
      type: 'number',
      min: -90,
      max: 90,
      access: {
        create: staffOnly,
        update: staffOnly,
      },
    },
    {
      name: 'dropLongitude',
      type: 'number',
      min: -180,
      max: 180,
      access: {
        create: staffOnly,
        update: staffOnly,
      },
    },
    {
      name: 'dropMapLink',
      type: 'text',
      maxLength: 1000,
      validate: validateMapLink,
      access: {
        create: staffOnly,
        update: staffOnly,
      },
      admin: {
        description: 'Google Maps or OpenStreetMap link for the confirmed drop-off.',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
      maxLength: 800,
      admin: {
        description: 'Packaging, allergens, storage, or access instructions.',
      },
    },
    {
      name: 'donorAccount',
      type: 'relationship',
      relationTo: 'users',
      access: {
        create: () => false,
        update: staffOnly,
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Pickup scheduled', value: 'scheduled' },
        { label: 'Collected', value: 'collected' },
        { label: 'Delivered', value: 'delivered' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      access: {
        create: staffOnly,
        update: staffOnly,
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'matchedNgo',
      type: 'relationship',
      relationTo: 'ngos',
      access: {
        create: staffOnly,
        update: staffOnly,
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      access: {
        read: staffOnly,
        create: staffOnly,
        update: staffOnly,
      },
    },
  ],
  timestamps: true,
}
