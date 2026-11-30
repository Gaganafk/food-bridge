'use client'

import { useActionState, useEffect, useRef } from 'react'
import { sendMessageAction, type MessageFormState } from './actions'

const initialState: MessageFormState = { success: false, message: '' }

export function MessageComposer({ conversationID }: { conversationID: string }) {
  const [state, action, pending] = useActionState(sendMessageAction, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) formRef.current?.reset()
  }, [state])

  return (
    <form action={action} className="border-t border-[#dfe3d8] bg-white p-4 sm:p-5" ref={formRef}>
      <input name="conversationID" type="hidden" value={conversationID} />
      <div className="flex items-end gap-3">
        <label className="sr-only" htmlFor="message-body">
          Write a message
        </label>
        <textarea
          className="max-h-36 min-h-12 flex-1 resize-y rounded-2xl border border-[#d9ded4] bg-[#f7f7f1] px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#899188] focus:border-[#ef9f35] focus:ring-4 focus:ring-[#ef9f35]/15"
          id="message-body"
          maxLength={1200}
          name="body"
          placeholder="Write a message about pickup, quantity, or storage…"
          required
          rows={1}
        />
        <button
          aria-label="Send message"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ef9f35] text-[#153c30] transition hover:bg-[#ffc16a] disabled:opacity-50"
          disabled={pending}
          type="submit"
        >
          <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
            <path
              d="m4 4 17 8-17 8 3-8-3-8Zm3 8h14"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </div>
      {state.message && (
        <p className="mt-2 text-xs font-semibold text-red-700" role="alert">
          {state.message}
        </p>
      )}
    </form>
  )
}
