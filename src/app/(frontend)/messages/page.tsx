import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { Conversation, User } from '@/payload-types'
import { appAuth } from '@/lib/app-auth'
import { MessagingService } from '@/lib/messaging-service'
import { logoutAction, startConversationAction } from './actions'
import { MessageComposer } from './MessageComposer'

const asUser = (value: Conversation['donor'] | Conversation['acceptor']) =>
  value && typeof value === 'object' ? (value as User) : null

const time = (value: string) =>
  new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(value))

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ conversation?: string | string[] }>
}) {
  const user = await appAuth.currentUser()
  if (!user || user.status !== 'active') redirect('/account')

  const service = await MessagingService.forUser(user)
  const [conversations, partners] = await Promise.all([
    service.listConversations(),
    service.listAvailablePartners(),
  ])
  const requested = (await searchParams).conversation
  const requestedID = typeof requested === 'string' ? requested : null
  const activeConversation =
    conversations.find((item) => String(item.id) === requestedID) ?? conversations[0] ?? null
  const messages = activeConversation ? await service.getMessages(activeConversation.id) : []
  const activePartner = activeConversation
    ? user.role === 'donor'
      ? asUser(activeConversation.acceptor)
      : asUser(activeConversation.donor)
    : null

  return (
    <main className="min-h-screen bg-[#edf1e8] text-[#173c31]">
      <header className="border-b border-[#d8ded3] bg-[#153c30] px-5 py-4 text-white sm:px-8">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between">
          <Link className="flex items-center gap-3 font-extrabold" href="/">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ef9f35] text-[#153c30]">
              <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
                <path
                  d="M12 19V9m0 4c-4.5 0-7-2.2-7-6 4.5 0 7 2.1 7 6Zm0-2c4 0 6.3-2 6.3-5.3-4 0-6.3 1.9-6.3 5.3Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
            food bridge
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-x-4">
            {user.role === 'donor' && (
              <Link className="inline-flex min-h-11 items-center text-sm font-bold hover:text-[#ffc875] focus-visible:outline-2 focus-visible:outline-offset-4" href="/donations">
                My donations
              </Link>
            )}
            <Link
              className="hidden text-xs font-bold text-white/65 transition hover:text-white sm:block"
              href="/report"
            >
              Report an issue
            </Link>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-xs capitalize text-white/55">{user.role} account</p>
            </div>
            <form action={logoutAction}>
              <button className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold transition hover:bg-white/10">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-4 p-4 sm:p-6 lg:h-[calc(100vh-73px)] lg:grid-cols-[290px_minmax(0,1fr)_300px]">
        <aside className="overflow-hidden rounded-[24px] border border-[#dce1d8] bg-white lg:flex lg:flex-col">
          <div className="border-b border-[#e3e6df] p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#ca731c]">
              Your inbox
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold">Messages</h1>
          </div>
          <div className="max-h-72 overflow-y-auto p-2 lg:max-h-none lg:flex-1">
            {conversations.length === 0 ? (
              <div className="p-5 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e5eee3] text-[#176548]">
                  <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path
                      d="M5 5h14v11H9l-4 3V5Z"
                      stroke="currentColor"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </div>
                <p className="mt-4 text-sm font-bold">No conversations yet</p>
                <p className="mt-1 text-xs leading-5 text-[#758078]">
                  Choose a partner from the directory to say hello.
                </p>
              </div>
            ) : (
              conversations.map((conversation) => {
                const partner =
                  user.role === 'donor' ? asUser(conversation.acceptor) : asUser(conversation.donor)
                const isActive = activeConversation?.id === conversation.id
                return (
                  <Link
                    className={`mb-1 flex items-center gap-3 rounded-2xl p-3 transition ${isActive ? 'bg-[#e5eee3]' : 'hover:bg-[#f5f5ef]'}`}
                    href={`/messages?conversation=${encodeURIComponent(String(conversation.id))}`}
                    key={conversation.id}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#153c30] text-sm font-extrabold text-white">
                      {partner?.name?.charAt(0) ?? '?'}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-extrabold">
                        {partner?.name ?? 'Food Bridge member'}
                      </span>
                      <span className="block truncate text-xs text-[#758078]">
                        {partner?.organizationName ?? conversation.title}
                      </span>
                    </span>
                  </Link>
                )
              })
            )}
          </div>
        </aside>

        <section className="flex min-h-[580px] flex-col overflow-hidden rounded-[24px] border border-[#dce1d8] bg-[#f8f8f2]">
          {activeConversation ? (
            <>
              <div className="flex items-center gap-3 border-b border-[#dfe3d8] bg-white px-5 py-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ef9f35] font-extrabold text-[#153c30]">
                  {activePartner?.name?.charAt(0) ?? '?'}
                </span>
                <div>
                  <h2 className="font-extrabold">{activePartner?.name ?? 'Food Bridge member'}</h2>
                  <p className="text-xs text-[#758078]">
                    {activePartner?.organizationName} ·{' '}
                    {activePartner?.serviceArea || 'Local partner'}
                  </p>
                </div>
              </div>
              <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-7">
                {messages.length === 0 && (
                  <div className="mx-auto mt-12 max-w-sm rounded-2xl bg-[#e5eee3] p-6 text-center">
                    <p className="font-serif text-2xl font-semibold">Start with the essentials.</p>
                    <p className="mt-2 text-sm leading-6 text-[#667169]">
                      Share the food type, quantity, safe pickup window, and any storage
                      instructions.
                    </p>
                  </div>
                )}
                {messages.map((message) => {
                  const senderID =
                    typeof message.sender === 'object' ? message.sender.id : message.sender
                  const mine = String(senderID) === String(user.id)
                  return (
                    <div
                      className={`flex ${mine ? 'justify-end' : 'justify-start'}`}
                      key={message.id}
                    >
                      <div
                        className={`max-w-[78%] rounded-2xl px-4 py-3 ${mine ? 'rounded-br-md bg-[#153c30] text-white' : 'rounded-bl-md border border-[#dfe3d8] bg-white text-[#173c31]'}`}
                      >
                        <p className="whitespace-pre-wrap text-sm leading-6">{message.body}</p>
                        <p
                          className={`mt-1 text-right text-[10px] ${mine ? 'text-white/45' : 'text-[#8a928c]'}`}
                        >
                          {time(message.createdAt)}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <MessageComposer conversationID={String(activeConversation.id)} />
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e5eee3] text-[#176548]">
                <svg aria-hidden="true" className="h-8 w-8" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M5 5h14v11H9l-4 3V5Z"
                    stroke="currentColor"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  />
                </svg>
              </span>
              <h2 className="mt-5 font-serif text-3xl font-semibold">Build your first bridge</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#6e7a72]">
                Select someone from the partner directory to start a private conversation.
              </p>
            </div>
          )}
        </section>

        <aside className="overflow-hidden rounded-[24px] border border-[#dce1d8] bg-white lg:flex lg:flex-col">
          <div className="border-b border-[#e3e6df] p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#ca731c]">
              Partner directory
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold">
              {user.role === 'donor' ? 'Food acceptors' : 'Food donors'}
            </h2>
          </div>
          <div className="max-h-96 space-y-2 overflow-y-auto p-3 lg:max-h-none lg:flex-1">
            {partners.length === 0 ? (
              <p className="p-4 text-center text-sm leading-6 text-[#758078]">
                No active partners with the opposite role have joined yet.
              </p>
            ) : (
              partners.map((partner) => (
                <article className="rounded-2xl border border-[#e4e7df] p-4" key={partner.id}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e5eee3] font-extrabold text-[#176548]">
                      {partner.name?.charAt(0) ?? '?'}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold">{partner.name}</h3>
                      <p className="truncate text-xs text-[#758078]">{partner.organizationName}</p>
                    </div>
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-xs text-[#667169]">
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 text-[#ca731c]"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                    </svg>
                    {partner.serviceArea || 'Service area not listed'}
                  </p>
                  <form action={startConversationAction}>
                    <input name="recipientID" type="hidden" value={String(partner.id)} />
                    <button className="mt-4 w-full rounded-full bg-[#ef9f35] px-4 py-2.5 text-xs font-extrabold text-[#153c30] transition hover:bg-[#ffc16a]">
                      Message
                    </button>
                  </form>
                </article>
              ))
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}
