import type { CollectionConfig } from 'payload'

const staffOnly = ({ req }: { req: { user?: { collection?: string } | null } }) =>
  req.user?.collection === 'admins'

export const Ngos: CollectionConfig = {
  slug: 'ngos',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'serviceArea', 'active', 'updatedAt'],
    group: 'Food rescue',
  },
  access: {
    create: staffOnly,
    read: staffOnly,
    update: staffOnly,
    delete: staffOnly,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'contactName',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'serviceArea',
      type: 'text',
      required: true,
      admin: {
        description: 'City, neighbourhoods, or delivery radius this NGO can serve.',
      },
    },
    {
      name: 'foodPreferences',
      type: 'textarea',
      admin: {
        description: 'Accepted food types, capacity, and any handling restrictions.',
      },
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
