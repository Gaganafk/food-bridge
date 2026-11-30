import Link from 'next/link'
import { ReportForm } from './ReportForm'

export default function ReportPage() {
  return (
    <main className="min-h-screen bg-[#153c30] px-5 py-8 text-white sm:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between">
          <Link className="flex items-center gap-3 font-extrabold" href="/">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ef9f35] text-[#153c30]">
              <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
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
          <Link className="text-sm font-bold text-white/70 transition hover:text-white" href="/">
            Back to home
          </Link>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div className="lg:sticky lg:top-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.23em] text-[#ffc16a]">
              Safety and support
            </p>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Something went wrong? Tell us.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#d5e1da]">
              Report a food-safety concern, missed pickup, wrong map location, account issue, or
              inappropriate message. Staff can track each report through resolution.
            </p>
            <div className="mt-9 rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="font-extrabold text-[#ffc16a]">For immediate danger</p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Contact local emergency services first. This form is for Food Bridge operational
                follow-up.
              </p>
            </div>
          </div>
          <ReportForm />
        </div>
      </div>
    </main>
  )
}
