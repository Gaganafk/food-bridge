import Link from 'next/link'
import { CourseworkDownload } from './CourseworkDownload'

const icons = {
  dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  donate: 'M4 9h16l-2 11H6L4 9Zm3 0 3-5m7 5-3-5M10 13v3m4-3v3',
  donations: 'M8 5H5v16h14V5h-3M8 3h8v5H8zM8 14l2 2 5-5',
  messages: 'M4 4h16v12H9l-5 4V4Zm4 5h8m-8 3h5',
  partner: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8',
  report: 'M5 21V4m0 1c6-5 9 5 14 0v10c-5 5-8-5-14 0',
  staff: 'M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Zm-3-10 2 2 4-4',
  guide: 'M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  leaf: 'M12 19V9m0 4c-4.5 0-7-2.2-7-6 4.5 0 7 2.1 7 6Zm0-2c4 0 6.3-2 6.3-5.3-4 0-6.3 1.9-6.3 5.3Z',
} as const

const tasks = [
  { icon: 'donate', label: 'Donate food', href: '/donate', detail: 'Post surplus food and tell us where and when it’s ready.', color: 'bg-[#f7dcae] text-[#684117]' },
  { icon: 'donations', label: 'My donations', href: '/donations', detail: 'Check your offers from staff review through delivery.', color: 'bg-[#e1eee2] text-[#24543e]' },
  { icon: 'messages', label: 'Messages', href: '/messages', detail: 'Coordinate pickup and handoff details with your partners.', color: 'bg-[#e1eaf4] text-[#2a4f6b]' },
  { icon: 'partner', label: 'NGO partners', href: '/guide#for-ngos', detail: 'Learn how to join Food Bridge as a food acceptor.', color: 'bg-[#e8edd8] text-[#44501d]' },
  { icon: 'report', label: 'Report an issue', href: '/report', detail: 'Flag a pickup, location, food safety, or account issue.', color: 'bg-[#f5e5de] text-[#773d32]' },
  { icon: 'staff', label: 'Staff workspace', href: '/staff', detail: 'Review offers, manage partners, and resolve reports.', color: 'bg-[#eae4f0] text-[#5b4774]' },
] as const

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b591b]'

function Icon({ name, className = 'size-5' }: { name: keyof typeof icons; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

function BridgeArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 210" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-auto max-w-[44%] lg:block">
      <circle cx="242" cy="108" r="112" fill="#215041" />
      <circle cx="242" cy="108" r="89" fill="none" stroke="#49745f" strokeDasharray="3 6" />
      <path d="M22 172h309M53 157c26 0 31-14 53-14 21 0 24 14 44 14s27-14 46-14 24 14 46 14 29-14 49-14" fill="none" stroke="#49745f" strokeWidth="2" strokeLinecap="round" />
      <path d="M83 148v-27h11v9h195v-9h11v27h-11v-7H94v7Z" fill="#e8b86f" />
      <path d="M94 140c23 0 33-42 97-42s73 42 97 42" fill="none" stroke="#e8b86f" strokeWidth="4" />
      <path d="M111 133v-5m17 5v-18m20 18v-28m21 28v-33m22 33V98m22 35v-33m22 33v-28m21 28v-18m17 18v-5" stroke="#e8b86f" strokeWidth="2" />
      <path d="M185 97V71c0-14-13-26-27-25 0 16 11 28 27 28m0 12c0-19 13-32 33-32 0 19-14 32-33 32" fill="#a8c7a1" stroke="#a8c7a1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="270" cy="58" r="13" fill="#f3b560" />
      <path d="M104 79h32m-22-6h12m155 19h27m-21-6h12" stroke="#a8c7a1" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f7f5ec] text-[#153c30] lg:grid lg:grid-cols-[216px_minmax(0,1fr)]">
      <aside className="hidden flex-col border-r border-[#dde2d7] bg-[#fcfbf6] px-4 py-5 lg:flex">
        <Link href="/" className={`flex min-h-12 items-center gap-3 rounded-xl px-2 text-xl font-extrabold tracking-tight ${focus}`}>
          <span className="grid size-10 place-items-center rounded-full bg-[#ef9f35]"><Icon name="leaf" className="size-6" /></span>
          food bridge
        </Link>
        <nav aria-label="Workspace navigation" className="mt-8 flex-1">
          <p className="mb-2 px-3 text-sm font-bold text-[#52665b]">Workspace</p>
          <Link href="/" aria-current="page" className={`flex min-h-11 items-center gap-3 rounded-xl bg-[#153c30] px-3 text-sm font-bold text-white ${focus}`}><Icon name="dashboard" /> Dashboard</Link>
          <ul className="mt-2 space-y-1">
            {tasks.map((task) => (
              <li key={task.href}>
                <Link href={task.href} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold hover:bg-[#edf1e8] ${focus}`}><Icon name={task.icon} />{task.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/guide" className={`mt-4 flex min-h-11 items-center gap-3 rounded-xl border-t border-[#dde2d7] px-3 text-sm font-semibold hover:bg-[#edf1e8] ${focus}`}><Icon name="guide" />How it works</Link>
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="border-b border-[#dde2d7] bg-[#fcfbf6] px-5 sm:px-8">
          <div className="mx-auto flex min-h-[68px] max-w-6xl flex-wrap items-center justify-between gap-2 py-2">
            <p className="hidden text-sm font-semibold text-[#52665b] lg:block">Workspace <span aria-hidden="true" className="px-2">/</span> <span className="text-[#153c30]">Dashboard</span></p>
            <Link href="/" className={`flex min-h-11 items-center gap-2 rounded-lg text-lg font-extrabold lg:hidden ${focus}`}>
              <span className="grid size-9 place-items-center rounded-full bg-[#ef9f35]"><Icon name="leaf" /></span> food bridge
            </Link>
            <Link href="/account" className={`inline-flex min-h-11 items-center rounded-full border border-[#bbcbbd] bg-white px-4 text-sm font-bold hover:bg-[#edf1e8] ${focus}`}>Account <Icon name="arrow" className="ml-2 size-4" /></Link>
          </div>
        </header>
        <main className="mx-auto max-w-[1216px] px-5 py-6 sm:px-8 sm:py-7">
          <section className="relative isolate overflow-hidden rounded-3xl bg-[#153c30] px-6 py-7 text-white sm:px-9 sm:py-8">
            <BridgeArtwork />
            <div className="relative max-w-[570px] lg:max-w-[58%]">
              <p className="text-sm font-bold text-[#ffc575]">FOOD RESCUE WORKSPACE</p>
              <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Food Bridge dashboard</h1>
              <p className="mt-3 max-w-lg text-base leading-6 text-[#dfebe2]">Share surplus food, coordinate with NGO partners, and follow each handoff.</p>
            </div>
          </section>
          <section aria-labelledby="task-heading" className="mt-6">
            <h2 id="task-heading" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">What would you like to do?</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {tasks.map((task) => (
                <li key={task.href} id={task.icon === 'donate' ? 'donate' : undefined} className="min-w-0">
                  <Link href={task.href} className={`group block h-full rounded-2xl border p-4 motion-safe:transition-colors ${task.icon === 'donate' ? 'border-[#ddae67] bg-[#fff4e1] hover:bg-[#fae9c9]' : 'border-[#dce2d7] bg-[#fffefa] hover:border-[#aabfaf] hover:bg-[#f2f6eb]'} ${focus}`}>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`grid size-10 place-items-center rounded-xl ${task.color}`}><Icon name={task.icon} /></span>
                      <Icon name="arrow" className="size-5 text-[#3d5b4a] motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                    </div>
                    <h3 className="mt-2.5 text-base font-extrabold">{task.label}</h3>
                    <p className="mt-1 text-sm leading-5 text-[#495f52]">{task.detail}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl border border-[#dce2d7] bg-[#ecf0e5] px-4 py-2">
            <p className="flex items-center gap-2 text-sm font-semibold"><Icon name="guide" /> New to Food Bridge?</p>
            <Link href="/guide" className={`inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold hover:underline ${focus}`}>See how it works <Icon name="arrow" className="size-4" /></Link>
          </div>
          <CourseworkDownload />
        </main>
      </div>
    </div>
  )
}
