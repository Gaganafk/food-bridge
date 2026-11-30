import type { Access, CollectionConfig, Where } from 'payload'
import { adminFieldAccess, isPayloadAdmin, ownUserFieldAccess } from '@/access/appUsers'

const readUsers: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection !== 'users' || req.user.status !== 'active') return false

  const where: Where = {
    or: [{ id: { equals: req.user.id } }, { status: { equals: 'active' } }],
  }
  return where
}

const updateOwnProfile: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection !== 'users') return false
  return { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'organizationName', 'status', 'updatedAt'],
    group: 'Food rescue',
  },
  access: {
    admin: ({ req }) => req.user?.collection === 'admins',
    create: () => true,
    read: readUsers,
    update: updateOwnProfile,
    delete: isPayloadAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      maxLength: 100,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      saveToJWT: true,
      options: [
        { label: 'Food donor', value: 'donor' },
        { label: 'Food acceptor / NGO', value: 'acceptor' },
      ],
      access: {
        update: adminFieldAccess,
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'organizationName',
      type: 'text',
      required: true,
      maxLength: 140,
    },
    {
      name: 'serviceArea',
      type: 'text',
      maxLength: 160,
      admin: {
        description: 'Neighbourhood, city, or delivery area.',
      },
    },
    {
      name: 'phone',
      type: 'text',
      maxLength: 30,
      access: {
        read: ownUserFieldAccess,
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      saveToJWT: true,
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Suspended', value: 'suspended' },
      ],
      access: {
        create: adminFieldAccess,
        update: adminFieldAccess,
      },
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
