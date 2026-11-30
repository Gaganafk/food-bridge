import config from '@payload-config'
import Link from 'next/link'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

const managementAreas = [
  {
    title: 'Food donations',
    text: 'Review incoming offers, coordinate pickups, match NGOs, and update delivery status.',
    href: '/admin/collections/food-donations',
    accent: 'bg-[#ef9f35] text-[#153c30]',
    icon: <path d="M8 4v5m-2.5-5v5A2.5 2.5 0 0 0 8 11.5V20m8-16v16m0-16c2.2 1.6 3 4.1 3 6.5h-3" />,
  },
  {
    title: 'NGO partners',
    text: 'Maintain verified organisations, service areas, capacity, and food preferences.',
    href: '/admin/collections/ngos',
    accent: 'bg-[#dcebdd] text-[#176548]',
    icon: (
      <>
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="8" r="3" />
        <path d="M3.5 20c.5-4 2-6 4.5-6s4 2 4.5 6m0 0c.4-3.2 1.9-5 4.5-5 2.3 0 3.6 1.7 4 5" />
      </>
    ),
  },
  {
    title: 'App users',
    text: 'Manage donor and acceptor accounts, roles, profiles, and account status.',
    href: '/admin/collections/users',
    accent: 'bg-[#e7e0f3] text-[#644c80]',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21c.5-5 2.8-7 7-7s6.5 2 7 7" />
      </>
    ),
  },
  {
    title: 'Conversations',
    text: 'Review participant pairings and monitor the operational messaging channel.',
    href: '/admin/collections/conversations',
    accent: 'bg-[#dce8ef] text-[#305f75]',
    icon: <path d="M5 5h14v11H9l-4 3V5Z" />,
  },
  {
    title: 'Messages',
    text: 'Audit immutable donor-to-acceptor messages and investigate reported issues.',
    href: '/admin/collections/messages',
    accent: 'bg-[#f4e2d6] text-[#8a4d2a]',
    icon: (
      <>
        <path d="M4 6h16v12H4z" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  },
  {
    title: 'Reports',
    text: 'Review safety, pickup, location, conduct, and account reports through resolution.',
    href: '/admin/collections/reports',
    accent: 'bg-[#f5dddd] text-[#8c3737]',
    icon: (
      <>
        <path d="M12 3 3.5 19h17L12 3Z" />
        <path d="M12 9v4m0 3h.01" />
      </>
    ),
  },
  {
    title: 'Media library',
    text: 'Organise uploaded files and media used by Food Bridge administrators.',
    href: '/admin/collections/media',
    accent: 'bg-[#ecebdc] text-[#676329]',
    icon: (
      <>
        <rect height="16" rx="2" width="18" x="3" y="4" />
        <circle cx="9" cy="10" r="2" />
        <path d="m5 18 4-4 3 3 2-2 5 3" />
      </>
    ),
  },
]

function BrandMark() {
  return (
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
  )
}

export default async function StaffPage() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })

  if (!user || user.collection !== 'admins') {
    return (
      <main className="min-h-screen bg-[#153c30] px-5 py-8 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <header className="flex items-center justify-between">
            <Link className="flex items-center gap-3 font-extrabold" href="/">
              <BrandMark />
              food bridge
            </Link>
            <Link className="text-sm font-bold text-white/65 transition hover:text-white" href="/">
              Back to home
            </Link>
          </header>

          <div className="grid min-h-[calc(100vh-120px)] items-center gap-12 py-16 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.23em] text-[#ffc16a]">
                Food Bridge operations
              </p>
              <h1 className="mt-5 max-w-2xl font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-7xl">
                One secure place to manage every handoff.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#d5e1da]">
                Staff administrators can manage donations, NGO partners, app users, conversations,
                messages, and media through the secure Payload control panel.
              </p>
            </div>

            <section className="rounded-[30px] bg-[#f8f6ed] p-7 text-[#153c30] shadow-[0_28px_80px_rgba(0,0,0,0.2)] sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e4eee2] text-[#176548]">
                <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24">
                  <rect
                    height="11"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    width="14"
                    x="5"
                    y="9"
                  />
                  <path
                    d="M8 9V7a4 4 0 0 1 8 0v2m-4 4v3"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-[#ca731c]">
                Staff access
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold">Sign in to the admin panel</h2>
              <p className="mt-3 text-sm leading-6 text-[#667169]">
                Admin authentication is separate from donor and acceptor accounts and uses the
                platform-managed secure login.
              </p>
              <Link
                className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[#153c30] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#205c49]"
                href="/admin"
              >
                Continue to admin sign in
                <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M5 12h14m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </Link>
              <div className="my-6 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.15em] text-[#9a9f97]">
                <span className="h-px flex-1 bg-[#dcded4]" />
                Not staff?
                <span className="h-px flex-1 bg-[#dcded4]" />
              </div>
              <Link
                className="flex items-center justify-center rounded-full border border-[#d5d9d0] px-6 py-3.5 text-sm font-bold transition hover:border-[#ef9f35]"
                href="/account"
              >
                Donor or acceptor login
              </Link>
            </section>
          </div>
        </div>
      </main>
    )
  }

  const [
    donations,
    newDonations,
    scheduledDonations,
    deliveredDonations,
    ngos,
    activeNgos,
    users,
    conversations,
    messages,
    reports,
    openReports,
  ] = await Promise.all([
    payload.count({ collection: 'food-donations', overrideAccess: false, user }),
    payload.count({
      collection: 'food-donations',
      overrideAccess: false,
      user,
      where: { status: { equals: 'new' } },
    }),
    payload.count({
      collection: 'food-donations',
      overrideAccess: false,
      user,
      where: { status: { equals: 'scheduled' } },
    }),
    payload.count({
      collection: 'food-donations',
      overrideAccess: false,
      user,
      where: { status: { equals: 'delivered' } },
    }),
    payload.count({ collection: 'ngos', overrideAccess: false, user }),
    payload.count({
      collection: 'ngos',
      overrideAccess: false,
      user,
      where: { active: { equals: true } },
    }),
    payload.count({ collection: 'users', overrideAccess: false, user }),
    payload.count({ collection: 'conversations', overrideAccess: false, user }),
    payload.count({ collection: 'messages', overrideAccess: false, user }),
    payload.count({ collection: 'reports', overrideAccess: false, user }),
    payload.count({
      collection: 'reports',
      overrideAccess: false,
      user,
      where: { status: { equals: 'open' } },
    }),
  ])

  const metrics = [
    {
      label: 'Food offers',
      value: donations.totalDocs,
      detail: `${newDonations.totalDocs} awaiting review`,
    },
    {
      label: 'Pickups scheduled',
      value: scheduledDonations.totalDocs,
      detail: `${deliveredDonations.totalDocs} delivered`,
    },
    { label: 'NGO partners', value: ngos.totalDocs, detail: `${activeNgos.totalDocs} active` },
    { label: 'App users', value: users.totalDocs, detail: 'Donors and acceptors' },
    {
      label: 'Conversations',
      value: conversations.totalDocs,
      detail: `${messages.totalDocs} total messages`,
    },
    { label: 'Reports', value: reports.totalDocs, detail: `${openReports.totalDocs} open` },
  ]

  return (
    <main className="min-h-screen bg-[#edf1e8] text-[#173c31]">
      <header className="bg-[#153c30] px-5 py-5 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link className="flex items-center gap-3 font-extrabold" href="/">
            <BrandMark />
            food bridge
            <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-white/65">
              Staff
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              className="hidden rounded-full border border-white/20 px-4 py-2 text-xs font-bold transition hover:bg-white/10 sm:block"
              href="/admin"
            >
              Open Payload admin
            </Link>
            <Link
              className="rounded-full bg-[#ef9f35] px-4 py-2 text-xs font-extrabold text-[#153c30] transition hover:bg-[#ffc16a]"
              href="/admin/logout"
            >
              Sign out
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#ca731c]">
              Operations command center
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Welcome back, Food Bridge team.
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#667169]">
              Live operational totals and direct access to every managed area.
            </p>
          </div>
          <p className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#667169] shadow-sm">
            Signed in as {user.email}
          </p>
        </div>

        <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {metrics.map((metric) => (
            <article
              className="rounded-[22px] border border-[#dce1d8] bg-white p-5"
              key={metric.label}
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#7a857e]">
                {metric.label}
              </p>
              <p className="mt-3 font-serif text-4xl font-semibold text-[#153c30]">
                {metric.value}
              </p>
              <p className="mt-2 text-xs text-[#7a857e]">{metric.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ca731c]">
                Manage everything
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold">Admin workspaces</h2>
            </div>
            <Link className="text-sm font-extrabold text-[#176548] hover:underline" href="/admin">
              View full admin dashboard
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {managementAreas.map((area) => (
              <Link
                className="group rounded-[24px] border border-[#dce1d8] bg-white p-6 transition hover:-translate-y-1 hover:border-[#efb060] hover:shadow-[0_18px_45px_rgba(21,60,48,0.08)]"
                href={area.href}
                key={area.title}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${area.accent}`}
                >
                  <svg
                    aria-hidden="true"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    viewBox="0 0 24 24"
                  >
                    {area.icon}
                  </svg>
                </span>
                <div className="mt-7 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-extrabold">{area.title}</h3>
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5 text-[#a8afa9] transition group-hover:translate-x-1 group-hover:text-[#ca731c]"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M5 12h14m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#6e7a72]">{area.text}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
