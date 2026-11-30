'use client'

import Link from 'next/link'

export default function MessagesError({ retry }: { error: Error; retry: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#153c30] p-6 text-center text-white">
      <div className="max-w-md rounded-[28px] bg-white p-8 text-[#153c30]">
        <h1 className="font-serif text-3xl font-semibold">Your inbox hit a snag.</h1>
        <p className="mt-3 text-sm leading-6 text-[#667169]">
          No message was lost. Try loading the conversation again, or return to sign in.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <button
            className="rounded-full bg-[#ef9f35] px-5 py-3 text-sm font-extrabold"
            onClick={retry}
          >
            Try again
          </button>
          <Link
            className="rounded-full border border-[#d8ded3] px-5 py-3 text-sm font-bold"
            href="/account"
          >
            Account
          </Link>
        </div>
      </div>
    </main>
  )
}
