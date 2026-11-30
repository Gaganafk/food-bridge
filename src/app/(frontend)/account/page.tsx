import Link from 'next/link'
import { redirect } from 'next/navigation'
import { appAuth } from '@/lib/app-auth'
import { LoginForm, RegisterForm } from './AuthForms'

export default async function AccountPage() {
  if (await appAuth.currentUser()) redirect('/messages')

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
          <div className="flex items-center gap-5">
            <Link
              className="text-sm font-bold text-white/70 transition hover:text-white"
              href="/staff"
            >
              Staff admin
            </Link>
            <Link className="text-sm font-bold text-white/70 transition hover:text-white" href="/">
              Back to home
            </Link>
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="lg:sticky lg:top-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.23em] text-[#ffc16a]">
              Food rescue inbox
            </p>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Plan the handoff, together.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#d5e1da]">
              Private, role-aware messaging lets donors and food acceptors confirm quantity, timing,
              storage, and pickup details in one place.
            </p>
            <div className="mt-8 grid gap-3 text-sm text-white/75">
              {[
                'Only conversation participants can read messages',
                'Donor and acceptor roles are enforced server-side',
                'Every message is stored as an immutable operational record',
              ].map((item) => (
                <p className="flex items-start gap-3" key={item}>
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ef9f35] text-[#153c30]">
                    <svg aria-hidden="true" className="h-3 w-3" fill="none" viewBox="0 0 24 24">
                      <path
                        d="m5 12 4 4L19 6"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </span>
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-10">
              <LoginForm />
            </div>
          </div>
          <RegisterForm />
        </div>
      </div>
    </main>
  )
}
