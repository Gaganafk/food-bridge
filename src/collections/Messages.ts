import type {
  Access,
  CollectionAfterChangeHook,
  CollectionBeforeValidateHook,
  CollectionConfig,
  Where,
} from 'payload'
import { isActiveAppUser, isPayloadAdmin } from '@/access/appUsers'

const relationshipID = (value: unknown) => {
  if (typeof value === 'string' || typeof value === 'number') return value
  if (value && typeof value === 'object' && 'id' in value) {
    return (value as { id: string | number }).id
  }
  return null
}

const participantMessageAccess: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection !== 'users' || req.user.status !== 'active') return false

  const where: Where = {
    or: [
      { 'conversation.donor': { equals: req.user.id } },
      { 'conversation.acceptor': { equals: req.user.id } },
    ],
  }
  return where
}

const validateMessage: CollectionBeforeValidateHook = async ({ data, operation, req }) => {
  if (operation !== 'create' || !data || req.user?.collection !== 'users') return data

  const conversationID = relationshipID(data.conversation)
  if (!conversationID) throw new Error('A conversation is required.')

  const conversation = await req.payload.findByID({
    collection: 'conversations',
    id: conversationID,
    depth: 0,
    overrideAccess: true,
    req,
  })

  const donorID = relationshipID(conversation.donor)
  const acceptorID = relationshipID(conversation.acceptor)
  const currentID = String(req.user.id)
  if (currentID !== String(donorID) && currentID !== String(acceptorID)) {
    throw new Error('You are not a participant in this conversation.')
  }

  data.sender = req.user.id
  data.body = typeof data.body === 'string' ? data.body.trim() : ''
  if (!data.body) throw new Error('Write a message before sending.')
  return data
}

const touchConversation: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  const conversationID = relationshipID(doc.conversation)
  if (!conversationID) return doc

  await req.payload.update({
    collection: 'conversations',
    id: conversationID,
    data: { lastMessageAt: doc.createdAt },
    overrideAccess: true,
    req,
  })
  return doc
}

export const Messages: CollectionConfig = {
  slug: 'messages',
  admin: {
    useAsTitle: 'body',
    defaultColumns: ['body', 'sender', 'conversation', 'createdAt'],
    group: 'Messaging',
  },
  access: {
    create: isActiveAppUser,
    read: participantMessageAccess,
    update: () => false,
    delete: isPayloadAdmin,
    admin: ({ req }) => req.user?.collection === 'admins',
  },
  hooks: {
    beforeValidate: [validateMessage],
    afterChange: [touchConversation],
  },
  fields: [
    {
      name: 'conversation',
      type: 'relationship',
      relationTo: 'conversations',
      required: true,
      access: {
        update: () => false,
      },
    },
    {
      name: 'sender',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      access: {
        create: () => false,
        update: () => false,
      },
    },
    {
      name: 'body',
      type: 'textarea',
      required: true,
      minLength: 1,
      maxLength: 1200,
      access: {
        update: () => false,
      },
    },
  ],
  timestamps: true,
}
