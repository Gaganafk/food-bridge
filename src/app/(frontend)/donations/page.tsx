import config from '@payload-config'
import Link from 'next/link'
import { getPayload, type Where } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { isHttpMapLink } from '@/lib/map-links'
import type { FoodDonation } from '@/payload-types'

const stages = {
  new: ['Awaiting review', 'Staff will review your offer before arranging a handoff.'],
  contacted: ['Contacted', 'Staff have marked your offer as contacted. Check any instructions they shared.'],
  scheduled: ['Pickup scheduled', 'Follow the pickup instructions confirmed by your coordinator.'],
  collected: ['Collected', 'Your food has been collected and is on its way to the recipient.'],
  delivered: ['Delivered', 'Your donation reached its destination. Thank you for sharing.'],
  cancelled: ['Cancelled', 'This offer is closed and will not be collected.'],
} as const

const foodLabels: Record<FoodDonation['foodType'], string> = {
  'cooked-meals': 'Cooked meals',
  'fresh-produce': 'Fresh produce',
  bakery: 'Bakery items',
  groceries: 'Packaged groceries',
  mixed: 'Mixed food',
}
const units: Record<FoodDonation['quantityUnit'], string> = {
  meals: 'meals', kg: 'kg', boxes: 'boxes', trays: 'trays',
}
const active = ['new', 'contacted', 'scheduled', 'collected']
const views = [
  { key: 'all', label: 'All offers' },
  { key: 'active', label: 'In progress' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'cancelled', label: 'Cancelled' },
] as const
const time = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC',
})

const button = 'inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4'

type TrackedOffer = Pick<FoodDonation,
  'foodType' | 'quantity' | 'quantityUnit' | 'status' | 'pickupWindow' |
  'pickupAddress' | 'pickupLatitude' | 'pickupLongitude' | 'pickupMapLink'
>

function DonationCard({ offer }: { offer: TrackedOffer }) {
  const [label, detail] = stages[offer.status]
  const pinned = offer.pickupLatitude != null && offer.pickupLongitude != null
  const directions = offer.pickupMapLink && isHttpMapLink(offer.pickupMapLink)
    ? offer.pickupMapLink
    : pinned
      ? `https://www.openstreetmap.org/?mlat=${offer.pickupLatitude}&mlon=${offer.pickupLongitude}#map=17/${offer.pickupLatitude}/${offer.pickupLongitude}`
      : null

  return (
    <article className="rounded-3xl border border-[#d8e1d4] bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold">{foodLabels[offer.foodType]}</h2>
          <p className="mt-1 text-sm font-semibold text-[#52635a]">{offer.quantity} {units[offer.quantityUnit]}</p>
        </div>
        <span className={`rounded-full px-3 py-1.5 text-sm font-bold ${offer.status === 'cancelled' ? 'bg-[#f6e7df] text-[#783922]' : 'bg-[#e7efe2] text-[#23523d]'}`}>
          {label}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#44574e]">{detail}</p>
      <dl className="mt-5 grid gap-4 border-t border-[#d8e1d4] pt-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-bold">Offered pickup time</dt>
          <dd className="mt-1 text-[#52635a]"><time dateTime={offer.pickupWindow}>{time.format(new Date(offer.pickupWindow))} UTC</time></dd>
        </div>
        <div className="min-w-0">
          <dt className="font-bold">Pickup address</dt>
          <dd className="mt-1 break-words text-[#52635a]">{offer.pickupAddress}</dd>
        </div>
      </dl>
      {directions && <a className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#176548] underline underline-offset-4" href={directions} rel="noreferrer" target="_blank">Open pickup map (new tab)</a>}
    </article>
  )
}

export default async function DonationsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; page?: string }>
}) {
  const user = await appAuth.currentUser()
  const isDonor = user?.status === 'active' && user.role === 'donor'
  const params = await searchParams
  const view = views.find(({ key }) => key === params.view)?.key ?? 'all'
  const page = typeof params.page === 'string' && /^\d{1,5}$/.test(params.page) ? Math.max(1, Number(params.page)) : 1
  const href = (selected: string, number = 1) => `/donations?view=${selected}&page=${number}`
  const result = isDonor
    ? await (async () => {
        try {
          const payload = await getPayload({ config })
          const where: Where = { donorAccount: { equals: user.id } }
          if (view !== 'all') where.status = view === 'active' ? { in: active } : { equals: view }
          return await payload.find({
            collection: 'food-donations',
            user,
            overrideAccess: false,
            depth: 0,
            where,
            sort: '-createdAt',
            page,
            limit: 12,
            select: { foodType: true, quantity: true, quantityUnit: true, status: true, pickupWindow: true, pickupAddress: true, pickupLatitude: true, pickupLongitude: true, pickupMapLink: true },
          })
        } catch {
          return null
        }
      })()
    : null

  return (
    <main className="min-h-screen bg-[#f7f5ec] text-[#153c30]">
      <header className="bg-[#153c30] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link className={`${button} px-0 text-xl`} href="/" aria-label="Food Bridge dashboard">food bridge</Link>
          <nav aria-label="Donation navigation" className="flex flex-wrap gap-2">
            <Link className={`${button} border border-[#82998d]`} href="/messages">Messages</Link>
            <Link className={`${button} bg-[#ef9f35] text-[#153c30]`} href="/donate">Offer food</Link>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#885019]">Donor workspace</p>
        <h1 className="mt-3 font-serif text-5xl font-semibold tracking-tight sm:text-6xl">My donations</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-[#44574e]">Follow the offers you submitted while signed into your donor account, from staff review through delivery.</p>
        {!isDonor ? (
          <section className="mt-8 rounded-3xl border border-[#d8e1d4] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold">{user ? 'Tracking is for active donor accounts' : 'Sign in to track your offers'}</h2>
            <p className="mt-2 text-sm leading-6 text-[#44574e]">{user ? 'You can still coordinate with partners through your inbox.' : 'Guest offers remain with the Food Bridge team and won’t appear in an account.'}</p>
            <Link className={`${button} mt-5 bg-[#153c30] text-white`} href={user ? '/messages' : '/account'}>{user ? 'Open messages' : 'Sign in or create an account'}</Link>
          </section>
        ) : (
          <>
            <nav aria-label="Filter offers" className="mt-8 flex flex-wrap gap-2">
              {views.map(({ key, label }) => (
                <Link key={key} href={href(key)} aria-current={view === key ? 'page' : undefined} className={`${button} border border-[#b9c9bd] ${view === key ? 'bg-[#153c30] text-white' : 'bg-white hover:bg-[#edf1e8]'}`}>{label}</Link>
              ))}
            </nav>
            {!result ? (
              <p role="alert" className="mt-5 rounded-2xl bg-white p-5 text-sm">We couldn’t load your offers. Refresh the page to try again.</p>
            ) : (
              <>
                <p className="my-5 text-sm font-semibold text-[#52635a]">{result.totalDocs} {result.totalDocs === 1 ? 'offer' : 'offers'}</p>
                {result.docs.length ? (
                  <div className="grid gap-4 lg:grid-cols-2">
                    {result.docs.map((offer) => <DonationCard key={offer.id} offer={offer} />)}
                  </div>
                ) : (
                  <section className="rounded-3xl border border-[#d8e1d4] bg-white p-6 sm:p-8">
                    <h2 className="font-serif text-2xl font-semibold">No offers here yet</h2>
                    <p className="mt-2 text-sm text-[#44574e]">{view === 'all' && page === 1 ? 'Make a food offer while signed in and it will appear here.' : 'Try viewing all offers.'}</p>
                    <Link className={`${button} mt-5 bg-[#153c30] text-white`} href={view === 'all' && page === 1 ? '/donate' : href('all')}>{view === 'all' && page === 1 ? 'Make a food offer' : 'View all offers'}</Link>
                  </section>
                )}
                {result.docs.length > 0 && result.totalPages > 1 && (
                  <nav aria-label="Offer pages" className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                    {result.hasPrevPage && <Link className={`${button} border border-[#b9c9bd]`} href={href(view, page - 1)}>Previous</Link>}
                    <span>Page {page} of {result.totalPages}</span>
                    {result.hasNextPage && <Link className={`${button} border border-[#b9c9bd]`} href={href(view, page + 1)}>Next</Link>}
                  </nav>
                )}
              </>
            )}
          </>
        )}
      </div>
    </main>
  )
}
