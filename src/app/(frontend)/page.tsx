import Image from 'next/image'
import Link from 'next/link'
import { DonationForm } from './DonationForm'

const steps = [
  {
    number: '01',
    title: 'Share what you have',
    text: 'Tell us the food type, quantity, pickup location, and when it is ready.',
    icon: <path d="M8 4v5m-2.5-5v5A2.5 2.5 0 0 0 8 11.5V20m8-16v16m0-16c2.2 1.6 3 4.1 3 6.5h-3" />,
  },
  {
    number: '02',
    title: 'We find the right NGO',
    text: 'Our team matches your offer with a verified partner that can use it quickly.',
    icon: (
      <>
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="8" r="3" />
        <path d="M3.5 20c.5-4 2-6 4.5-6s4 2 4.5 6m0 0c.4-3.2 1.9-5 4.5-5 2.3 0 3.6 1.7 4 5" />
      </>
    ),
  },
  {
    number: '03',
    title: 'Pickup is coordinated',
    text: 'We confirm safe handling and arrange a clear handoff with the donor and NGO.',
    icon: (
      <>
        <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
  {
    number: '04',
    title: 'Food reaches people',
    text: 'Good food is served in time, instead of being sent to a landfill.',
    icon: (
      <path d="M12 21S4 16.3 4 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.6C20 16.3 12 21 12 21Z" />
    ),
  },
]

function Mark() {
  return (
    <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#ef9f35] text-[#153c30]">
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
  )
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#f7f5ec] text-[#173c31]">
      <section className="relative min-h-[760px] bg-[#153c30] text-white">
        <Image
          alt="Food Bridge volunteers sharing rescued fresh produce with a community member"
          className="object-cover object-[62%_center] opacity-75"
          fill
          loading="eager"
          priority
          sizes="100vw"
          src="/images/food-bridge-volunteers.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,48,38,0.98)_0%,rgba(13,48,38,0.88)_42%,rgba(13,48,38,0.28)_72%,rgba(13,48,38,0.15)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,52,41,0.2),rgba(14,52,41,0.05)_65%,rgba(14,52,41,0.5))]" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
          <a className="flex items-center gap-3" href="#" aria-label="Food Bridge home">
            <Mark />
            <span className="text-xl font-extrabold tracking-[-0.03em]">food bridge</span>
          </a>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 text-sm font-semibold lg:flex"
          >
            <a className="transition hover:text-[#ffc875]" href="#how-it-works">
              How it works
            </a>
            <a className="transition hover:text-[#ffc875]" href="#for-ngos">
              For NGOs
            </a>
            <Link className="inline-flex min-h-11 items-center transition hover:text-[#ffc875]" href="/donations">
              My donations
            </Link>
            <a className="transition hover:text-[#ffc875]" href="/messages">
              Messages
            </a>
            <a className="transition hover:text-[#ffc875]" href="/account">
              Sign in
            </a>
          </nav>
          <a
            className="rounded-full bg-[#ef9f35] px-5 py-3 text-sm font-extrabold text-[#153c30] transition hover:bg-[#ffc875]"
            href="#donate"
          >
            Donate food
          </a>
        </header>

        <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-5 pb-24 pt-12 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.17em] backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#ef9f35]" />
              Rescue food. Nourish communities.
            </div>
            <h1 className="mt-7 max-w-2xl font-serif text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[82px]">
              Good food deserves a <span className="text-[#ffc16a]">second table.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#e7eee8] sm:text-xl">
              Food Bridge connects surplus food from restaurants, shops, events, and homes with
              trusted NGOs that can serve it while it’s fresh.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                className="inline-flex items-center gap-3 rounded-full bg-[#ef9f35] px-7 py-4 text-sm font-extrabold text-[#153c30] transition hover:-translate-y-0.5 hover:bg-[#ffc875]"
                href="#donate"
              >
                Offer surplus food
                <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M5 12h14m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </a>
              <a
                className="rounded-full border border-white/35 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/10"
                href="/donations"
              >
                Track my donations
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-6 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-[#ffc16a]"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m5 12 4 4L19 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                Fast local matching
              </span>
              <span className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-[#ffc16a]"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m5 12 4 4L19 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                Verified NGO partners
              </span>
              <span className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-[#ffc16a]"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m5 12 4 4L19 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
                Safe pickup coordination
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:py-32" id="how-it-works">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.23em] text-[#cf741a]">
                One simple bridge
              </p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
                From surplus to support, without the guesswork.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-[#617069] lg:justify-self-end">
              We make food rescue practical for donors and useful for NGOs. Every offer is checked,
              matched, and coordinated by people who understand the urgency.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <article
                className="group rounded-[24px] border border-[#dedfcf] bg-[#fbfaf4] p-7 transition hover:-translate-y-1 hover:border-[#efb060] hover:shadow-[0_20px_50px_rgba(21,60,48,0.08)]"
                key={step.number}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e3eee4] text-[#176548] transition group-hover:bg-[#153c30] group-hover:text-white">
                    <svg
                      aria-hidden="true"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    >
                      {step.icon}
                    </svg>
                  </span>
                  <span className="font-serif text-xl text-[#c5c7b8]">{step.number}</span>
                </div>
                <h3 className="mt-8 text-xl font-extrabold tracking-[-0.02em] text-[#173c31]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-[#6a756e]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e5eee3] px-5 py-24 sm:px-8 lg:py-32" id="why-it-matters">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[500px] overflow-hidden rounded-[32px]">
            <Image
              alt="Volunteers preparing fresh produce for redistribution"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              src="/images/food-bridge-volunteers.png"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-[#f7f5ec]/95 p-5 backdrop-blur sm:inset-x-auto sm:left-5 sm:max-w-xs">
              <p className="font-serif text-2xl font-semibold text-[#153c30]">
                Waste less. Share more.
              </p>
              <p className="mt-2 text-sm leading-6 text-[#667169]">
                A timely pickup can turn an extra tray, crate, or box into a meal with dignity.
              </p>
            </div>
          </div>
          <div className="lg:pl-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.23em] text-[#bd6717]">
              Why it matters
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              The distance between waste and need is often just coordination.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#596a62]">
              Perfectly good food is lost every day because donors don’t know who can collect it,
              and NGOs don’t know what is available. Food Bridge closes that information gap.
            </p>
            <div className="mt-9 space-y-5">
              {[
                ['For donors', 'A clear, responsible way to handle surplus food.'],
                ['For NGOs', 'Reliable visibility into nearby food offers and pickup details.'],
                ['For communities', 'More food reaches people, with less pressure on landfills.'],
              ].map(([title, text]) => (
                <div className="flex gap-4" key={title}>
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ef9f35] text-[#173c31]">
                    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <path
                        d="m6 12 4 4 8-9"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.2"
                      />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#173c31]">{title}</h3>
                    <p className="mt-1 text-[15px] leading-6 text-[#647169]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#153c30] px-5 py-24 text-white sm:px-8 lg:py-32" id="donate">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <p className="text-xs font-extrabold uppercase tracking-[0.23em] text-[#ffc16a]">
              Make a food offer
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              Have good food to spare? Let’s move it where it matters.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#d5e1da]">
              Share a few details, review your offer, and send it to our team. We’ll confirm the
              donation before any pickup is scheduled.
            </p>
            <p className="mt-4 text-sm leading-6 text-[#d5e1da]">
              <Link className="inline-flex min-h-11 items-center font-bold text-[#ffc16a] underline underline-offset-4" href="/account">Sign in as a donor</Link>{' '}
              before submitting if you want to track this offer later.
            </p>
            <div className="mt-9 rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="text-sm font-extrabold text-[#ffc16a]">Before you submit</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#d5e1da]">
                <li className="flex gap-3">
                  <span className="text-[#ffc16a]">—</span> Food should be fresh and safe to eat.
                </li>
                <li className="flex gap-3">
                  <span className="text-[#ffc16a]">—</span> Keep it covered and stored at a safe
                  temperature.
                </li>
                <li className="flex gap-3">
                  <span className="text-[#ffc16a]">—</span> Share honest allergen and preparation
                  details.
                </li>
              </ul>
            </div>
          </div>
          <DonationForm />
        </div>
      </section>

      <section className="bg-[#ef9f35] px-5 py-20 sm:px-8" id="for-ngos">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.23em] text-[#805015]">
              NGO and community partners
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.035em] text-[#153c30] sm:text-5xl">
              Help good food find the right hands.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[#3d5348]">
              Join the partner network to receive food offers that match your location, capacity,
              and the communities you serve.
            </p>
          </div>
          <a
            className="shrink-0 rounded-full bg-[#153c30] px-8 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#205c49]"
            href="/account"
          >
            Create an acceptor account
          </a>
        </div>
      </section>

      <footer className="bg-[#0e2c24] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Mark />
            <div>
              <p className="font-extrabold">food bridge</p>
              <p className="mt-1 text-xs text-white/55">Connecting surplus with need.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm font-semibold text-white/65">
            <Link className="inline-flex min-h-11 items-center transition hover:text-white" href="/donations">
              My donations
            </Link>
            <a className="transition hover:text-white" href="#how-it-works">
              How it works
            </a>
            <a className="transition hover:text-white" href="#donate">
              Donate food
            </a>
            <a className="transition hover:text-white" href="#for-ngos">
              For NGOs
            </a>
            <a className="transition hover:text-white" href="/messages">
              Messages
            </a>
            <a className="transition hover:text-white" href="/account">
              Sign in
            </a>
            <a className="transition hover:text-white" href="/staff">
              Staff admin
            </a>
            <a className="transition hover:text-white" href="/report">
              Report an issue
            </a>
          </div>
          <p className="text-xs text-white/45">© {new Date().getFullYear()} Food Bridge</p>
        </div>
      </footer>
    </main>
  )
}
