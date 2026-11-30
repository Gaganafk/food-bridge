'use client'

import { useActionState } from 'react'
import { loginAction, registerAction, type AuthFormState } from './actions'

const initialState: AuthFormState = { message: '' }
const fieldClass =
  'mt-2 w-full rounded-xl border border-[#d9d8c9] bg-white px-4 py-3 text-[15px] text-[#19362f] outline-none transition placeholder:text-[#8b9288] focus:border-[#ef9f35] focus:ring-4 focus:ring-[#ef9f35]/15'

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState)

  return (
    <form
      action={action}
      className="rounded-[28px] border border-white/10 bg-white/7 p-6 backdrop-blur-sm sm:p-8"
    >
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffc16a]">
        Welcome back
      </p>
      <h2 className="mt-3 font-serif text-3xl font-semibold text-white">Sign in to your inbox</h2>
      <p className="mt-2 text-sm leading-6 text-white/65">
        Continue a conversation with your food rescue partners.
      </p>
      <div className="mt-7 space-y-5">
        <label className="block text-sm font-bold text-white/85">
          Email
          <input
            className={fieldClass}
            name="email"
            placeholder="you@example.org"
            required
            type="email"
          />
        </label>
        <label className="block text-sm font-bold text-white/85">
          Password
          <input
            className={fieldClass}
            minLength={8}
            name="password"
            placeholder="Your password"
            required
            type="password"
          />
        </label>
      </div>
      {state.message && (
        <p className="mt-5 rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900" role="alert">
          {state.message}
        </p>
      )}
      <button
        className="mt-6 w-full rounded-full bg-[#ef9f35] px-6 py-4 text-sm font-extrabold text-[#153c30] transition hover:bg-[#ffc16a] disabled:opacity-60"
        disabled={pending}
      >
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initialState)

  return (
    <form
      action={action}
      className="rounded-[28px] bg-[#f8f6ed] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.18)] sm:p-8"
    >
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ca731c]">
        Join Food Bridge
      </p>
      <h2 className="mt-3 font-serif text-3xl font-semibold text-[#153c30]">Create your account</h2>
      <p className="mt-2 text-sm leading-6 text-[#667169]">
        Connect directly while keeping every message private to its participants.
      </p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-bold text-[#294b41]">
          Your name
          <input className={fieldClass} name="name" placeholder="Full name" required />
          {state.errors?.name && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.name}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41]">
          Organisation
          <input
            className={fieldClass}
            name="organizationName"
            placeholder="Business or NGO"
            required
          />
          {state.errors?.organizationName && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.organizationName}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41]">
          I am a
          <select className={fieldClass} defaultValue="" name="role" required>
            <option disabled value="">
              Choose your role
            </option>
            <option value="donor">Food donor</option>
            <option value="acceptor">Food acceptor / NGO</option>
          </select>
          {state.errors?.role && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.role}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41]">
          City or service area
          <input
            className={fieldClass}
            name="serviceArea"
            placeholder="e.g. South Delhi"
            required
          />
          {state.errors?.serviceArea && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.serviceArea}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41]">
          Phone <span className="font-normal text-[#7b857e]">(optional)</span>
          <input
            className={fieldClass}
            inputMode="tel"
            name="phone"
            placeholder="+91 98765 43210"
          />
        </label>
        <label className="text-sm font-bold text-[#294b41]">
          Email
          <input
            className={fieldClass}
            name="email"
            placeholder="you@example.org"
            required
            type="email"
          />
          {state.errors?.email && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.email}</span>
          )}
        </label>
        <label className="text-sm font-bold text-[#294b41] sm:col-span-2">
          Password
          <input
            className={fieldClass}
            minLength={8}
            name="password"
            placeholder="At least 8 characters"
            required
            type="password"
          />
          {state.errors?.password && (
            <span className="mt-1 block text-xs text-red-700">{state.errors.password}</span>
          )}
        </label>
      </div>
      {state.message && (
        <p className="mt-5 rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900" role="alert">
          {state.message}
        </p>
      )}
      <button
        className="mt-6 w-full rounded-full bg-[#153c30] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#205c49] disabled:opacity-60"
        disabled={pending}
      >
        {pending ? 'Creating account…' : 'Create account & open inbox'}
      </button>
    </form>
  )
}
