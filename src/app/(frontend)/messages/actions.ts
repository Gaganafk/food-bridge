'use server'

import { refresh } from 'next/cache'
import { redirect } from 'next/navigation'
import { appAuth } from '@/lib/app-auth'
import { MessagingService } from '@/lib/messaging-service'

export type MessageFormState = {
  success: boolean
  message: string
}

export async function logoutAction() {
  await appAuth.logout()
  redirect('/account')
}

export async function startConversationAction(formData: FormData) {
  const user = await appAuth.currentUser()
  if (!user) redirect('/account')

  const recipientID = formData.get('recipientID')
  if (typeof recipientID !== 'string' || !recipientID) redirect('/messages')

  const service = await MessagingService.forUser(user)
  const conversation = await service.startConversation(recipientID)
  redirect(`/messages?conversation=${encodeURIComponent(String(conversation.id))}`)
}

export async function sendMessageAction(
  _previous: MessageFormState,
  formData: FormData,
): Promise<MessageFormState> {
  const user = await appAuth.currentUser()
  if (!user) return { success: false, message: 'Your session has expired. Please sign in again.' }

  const conversationID = formData.get('conversationID')
  const body = formData.get('body')
  if (typeof conversationID !== 'string' || typeof body !== 'string') {
    return { success: false, message: 'Message details are missing.' }
  }

  try {
    const service = await MessagingService.forUser(user)
    await service.sendMessage(conversationID, body)
    refresh()
    return { success: true, message: '' }
  } catch {
    return { success: false, message: 'We could not send this message. Please try again.' }
  }
}
