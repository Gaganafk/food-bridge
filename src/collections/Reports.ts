import type { CollectionBeforeValidateHook, CollectionConfig } from 'payload'
import { validateMapLink } from '@/lib/map-links'

const staffOnly = ({ req }: { req: { user?: { collection?: string } | null } }) =>
  req.user?.collection === 'admins'

const protectReport: CollectionBeforeValidateHook = ({ data, operation, req }) => {
  if (operation !== 'create' || !data) return data

  const isAppUser = req.user?.collection === 'users'
  if (!isAppUser && !data.contactEmail) {
    throw new Error('An email address is required for anonymous reports.')
  }

  data.reporter = isAppUser ? req.user?.id : null
  data.status = 'open'
  data.resolutionNotes = null
  return data
}

export const Reports: CollectionConfig = {
  slug: 'reports',
  admin: {
    useAsTitle: 'subject',
    defaultColumns: ['subject', 'category', 'status', 'contactEmail', 'createdAt'],
    group: 'Food rescue',
  },
  access: {
    create: () => true,
    read: staffOnly,
    update: staffOnly,
    delete: staffOnly,
  },
  hooks: {
    beforeValidate: [protectReport],
  },
  fields: [
    {
      name: 'subject',
      type: 'text',
      required: true,
      maxLength: 140,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Food safety concern', value: 'food-safety' },
        { label: 'Missed or delayed pickup', value: 'missed-pickup' },
        { label: 'Incorrect pickup or drop location', value: 'location' },
        { label: 'Message or user conduct', value: 'conduct' },
        { label: 'Account or login issue', value: 'account' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      minLength: 10,
      maxLength: 2000,
    },
    {
      name: 'contactEmail',
      type: 'email',
    },
    {
      name: 'reporter',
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
      name: 'locationAddress',
      type: 'textarea',
      maxLength: 500,
      admin: {
        description: 'Optional location connected to this report.',
      },
    },
    {
      name: 'latitude',
      type: 'number',
      min: -90,
      max: 90,
    },
    {
      name: 'longitude',
      type: 'number',
      min: -180,
      max: 180,
    },
    {
      name: 'locationMapLink',
      type: 'text',
      maxLength: 1000,
      validate: validateMapLink,
      admin: {
        description: 'Optional Google Maps or OpenStreetMap link for the reported location.',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'open',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'In review', value: 'in-review' },
        { label: 'Resolved', value: 'resolved' },
        { label: 'Closed', value: 'closed' },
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
      name: 'resolutionNotes',
      type: 'textarea',
      access: {
        create: staffOnly,
        update: staffOnly,
      },
    },
  ],
  timestamps: true,
}
