'use server'

import { redirect } from 'next/navigation'
import { appAuth } from '@/lib/app-auth'

export type AuthFormState = {
  message: string
  errors?: Record<string, string>
}

const clean = (formData: FormData, key: string, maxLength: number) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

export async function loginAction(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = clean(formData, 'email', 160).toLowerCase()
  const password = clean(formData, 'password', 200)

  if (!email || !password) {
    return { message: 'Enter your email and password.' }
  }

  try {
    await appAuth.login(email, password)
  } catch {
    return { message: 'Email or password is incorrect.' }
  }

  redirect('/messages')
}

export async function registerAction(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = clean(formData, 'name', 100)
  const organizationName = clean(formData, 'organizationName', 140)
  const serviceArea = clean(formData, 'serviceArea', 160)
  const phone = clean(formData, 'phone', 30)
  const email = clean(formData, 'email', 160).toLowerCase()
  const password = clean(formData, 'password', 200)
  const roleValue = clean(formData, 'role', 20)
  const role = roleValue === 'acceptor' ? 'acceptor' : roleValue === 'donor' ? 'donor' : null

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Enter your full name.'
  if (organizationName.length < 2) errors.organizationName = 'Enter your organisation name.'
  if (serviceArea.length < 2) errors.serviceArea = 'Enter your city or service area.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email.'
  if (password.length < 8) errors.password = 'Use at least 8 characters.'
  if (!role) errors.role = 'Choose donor or food acceptor.'

  if (Object.keys(errors).length > 0 || !role) {
    return { message: 'Please check the highlighted fields.', errors }
  }

  try {
    await appAuth.register({
      email,
      name,
      organizationName,
      password,
      phone: phone || undefined,
      role,
      serviceArea,
    })
  } catch {
    return { message: 'We could not create this account. The email may already be registered.' }
  }

  redirect('/messages')
}
