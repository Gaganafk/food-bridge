import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import type { User } from '@/payload-types'

const relationshipID = (value: unknown) => {
  if (typeof value === 'string' || typeof value === 'number') return value
  if (value && typeof value === 'object' && 'id' in value) {
    return (value as { id: string | number }).id
  }
  return null
}

export class MessagingService {
  private constructor(
    private readonly payload: Payload,
    private readonly currentUser: User,
  ) {}

  static async forUser(user: User) {
    return new MessagingService(await getPayload({ config }), user)
  }

  async listAvailablePartners() {
    const partnerRole = this.currentUser.role === 'donor' ? 'acceptor' : 'donor'
    const { docs } = await this.payload.find({
      collection: 'users',
      overrideAccess: false,
      user: this.currentUser,
      where: {
        and: [{ role: { equals: partnerRole } }, { status: { equals: 'active' } }],
      },
      sort: 'name',
      limit: 50,
      select: {
        name: true,
        role: true,
        organizationName: true,
        serviceArea: true,
      },
    })
    return docs
  }

  async listConversations() {
    const { docs } = await this.payload.find({
      collection: 'conversations',
      overrideAccess: false,
      user: this.currentUser,
      where: {
        or: [
          { donor: { equals: this.currentUser.id } },
          { acceptor: { equals: this.currentUser.id } },
        ],
      },
      depth: 1,
      sort: '-lastMessageAt',
      limit: 50,
    })
    return docs
  }

  async getMessages(conversationID: string | number) {
    await this.payload.findByID({
      collection: 'conversations',
      id: conversationID,
      overrideAccess: false,
      user: this.currentUser,
      depth: 0,
    })

    const { docs } = await this.payload.find({
      collection: 'messages',
      overrideAccess: false,
      user: this.currentUser,
      where: { conversation: { equals: conversationID } },
      depth: 1,
      sort: 'createdAt',
      limit: 100,
    })
    return docs
  }

  async startConversation(recipientID: string | number) {
    const recipient = await this.payload.findByID({
      collection: 'users',
      id: recipientID,
      overrideAccess: false,
      user: this.currentUser,
      depth: 0,
    })

    if (recipient.status !== 'active' || recipient.role === this.currentUser.role) {
      throw new Error('Choose an active member with the opposite role.')
    }

    const donor = this.currentUser.role === 'donor' ? this.currentUser : recipient
    const acceptor = this.currentUser.role === 'acceptor' ? this.currentUser : recipient
    const conversationKey = `${String(donor.id)}:${String(acceptor.id)}`

    const existing = await this.payload.find({
      collection: 'conversations',
      overrideAccess: false,
      user: this.currentUser,
      where: { conversationKey: { equals: conversationKey } },
      limit: 1,
      depth: 0,
    })
    if (existing.docs[0]) return existing.docs[0]

    return this.payload.create({
      collection: 'conversations',
      overrideAccess: false,
      user: this.currentUser,
      data: {
        donor: donor.id,
        acceptor: acceptor.id,
        conversationKey,
        title: `${donor.name} and ${acceptor.name}`,
        lastMessageAt: new Date().toISOString(),
      },
    })
  }

  async sendMessage(conversationID: string | number, body: string) {
    const cleanBody = body.trim().slice(0, 1200)
    if (!cleanBody) throw new Error('Write a message before sending.')

    const conversation = await this.payload.findByID({
      collection: 'conversations',
      id: conversationID,
      overrideAccess: false,
      user: this.currentUser,
      depth: 0,
    })

    const participantIDs = [
      relationshipID(conversation.donor),
      relationshipID(conversation.acceptor),
    ].map(String)
    if (!participantIDs.includes(String(this.currentUser.id))) {
      throw new Error('You are not a participant in this conversation.')
    }

    return this.payload.create({
      collection: 'messages',
      overrideAccess: false,
      user: this.currentUser,
      data: {
        conversation: conversation.id,
        sender: this.currentUser.id,
        body: cleanBody,
      },
    })
  }
}
