import type {
  Access,
  CollectionBeforeValidateHook,
  CollectionConfig,
  FieldAccess,
  Where,
} from 'payload'
import { isActiveAppUser, isPayloadAdmin } from '@/access/appUsers'

const participantAccess: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection !== 'users' || req.user.status !== 'active') return false

  const where: Where = {
    or: [{ donor: { equals: req.user.id } }, { acceptor: { equals: req.user.id } }],
  }
  return where
}

const participantFieldUpdate: FieldAccess = ({ req }) => req.user?.collection === 'admins'

const relationshipID = (value: unknown) => {
  if (typeof value === 'string' || typeof value === 'number') return value
  if (value && typeof value === 'object' && 'id' in value) {
    return (value as { id: string | number }).id
  }
  return null
}

const validateParticipants: CollectionBeforeValidateHook = async ({ data, operation, req }) => {
  if (operation !== 'create' || !data) return data

  const donorID = relationshipID(data.donor)
  const acceptorID = relationshipID(data.acceptor)
  if (!donorID || !acceptorID) throw new Error('A donor and an acceptor are required.')

  const [donor, acceptor] = await Promise.all([
    req.payload.findByID({
      collection: 'users',
      id: donorID,
      overrideAccess: true,
      req,
    }),
    req.payload.findByID({
      collection: 'users',
      id: acceptorID,
      overrideAccess: true,
      req,
    }),
  ])

  if (donor.role !== 'donor' || acceptor.role !== 'acceptor') {
    throw new Error('Conversations must connect one donor with one food acceptor.')
  }
  if (donor.status !== 'active' || acceptor.status !== 'active') {
    throw new Error('Both participants must have active accounts.')
  }

  if (req.user?.collection === 'users') {
    const currentID = String(req.user.id)
    if (currentID !== String(donorID) && currentID !== String(acceptorID)) {
      throw new Error('You can only create conversations that include your account.')
    }
  }

  data.conversationKey = `${String(donorID)}:${String(acceptorID)}`
  data.title = `${donor.name} and ${acceptor.name}`
  data.lastMessageAt = new Date().toISOString()
  return data
}

export const Conversations: CollectionConfig = {
  slug: 'conversations',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'donor', 'acceptor', 'lastMessageAt'],
    group: 'Messaging',
  },
  access: {
    create: isActiveAppUser,
    read: participantAccess,
    update: isPayloadAdmin,
    delete: isPayloadAdmin,
    admin: ({ req }) => req.user?.collection === 'admins',
  },
  hooks: {
    beforeValidate: [validateParticipants],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      access: {
        create: () => false,
        update: participantFieldUpdate,
      },
    },
    {
      name: 'conversationKey',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      access: {
        create: () => false,
        update: participantFieldUpdate,
      },
      admin: {
        hidden: true,
      },
    },
    {
      name: 'donor',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      filterOptions: {
        role: { equals: 'donor' },
      },
      access: {
        update: participantFieldUpdate,
      },
    },
    {
      name: 'acceptor',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      filterOptions: {
        role: { equals: 'acceptor' },
      },
      access: {
        update: participantFieldUpdate,
      },
    },
    {
      name: 'lastMessageAt',
      type: 'date',
      required: true,
      access: {
        create: () => false,
        update: participantFieldUpdate,
      },
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
