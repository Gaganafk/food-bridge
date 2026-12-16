import Link from 'next/link'
import { DonationForm } from '../DonationForm'

const checklist = [
  'Offer only fresh food that is safe to eat.',
  'Keep it covered and stored at a safe temperature.',
  'Include preparation, storage, and allergen details.',
]

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-[#f7f5ec] text-[#153c30]">
      <header className="border-b border-[#dce2d7] bg-[#fcfbf6] px-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 py-3">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
            Dashboard
          </Link>
          <Link href="/donations" className="inline-flex min-h-11 items-center rounded-full border border-[#bbcbbd] px-4 text-sm font-bold hover:bg-[#edf1e8] focus-visible:outline-2 focus-visible:outline-offset-4">My donations</Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-6 sm:px-8 sm:py-9 lg:grid-cols-[minmax(260px,0.75fr)_minmax(0,1.4fr)]">
        <div className="rounded-3xl bg-[#153c30] p-6 text-white sm:p-8 lg:self-start">
          <p className="text-sm font-extrabold text-[#ffc575]">FOOD RESCUE</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Donate food</h1>
          <p className="mt-4 text-base leading-7 text-[#dfebe2]">Tell us what’s available and review the details before you send. Our team will confirm the offer before scheduling pickup.</p>
          <p className="mt-3 text-sm leading-6 text-[#dfebe2]">
            <Link href="/account" className="inline-flex min-h-11 items-center rounded-md font-bold text-[#ffc575] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Sign in as a donor</Link>{' '}
            before submitting if you want to track this offer later.
          </p>
          <details className="mt-4 rounded-xl border border-[#739084] px-4 lg:open:pb-3">
            <summary className="min-h-11 cursor-pointer rounded-sm py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2">Food safety checklist</summary>
            <ul className="mb-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#dfebe2]">
              {checklist.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </details>
        </div>
        <DonationForm />
      </div>
    </main>
  )
}
