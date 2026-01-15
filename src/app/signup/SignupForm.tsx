'use client'

import React, { useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { signupUser } from '@/lib/api/auth' // centralized API
import { Eye, EyeOff } from 'lucide-react'
import { showError } from '@/lib/toast'
import { PASSWORD_REGEX } from '@/utils/Api'
import { ERROR_MESSAGES } from '@/lib/constants/errorMessages'

const BottomGradient = () => (
  <>
    <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-linear-to-r from-transparent via-purple-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
    <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-linear-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
  </>
)

const SignupForm = () => {
  const [loading, setLoading] = useState(false)
  const [verificationSent, setVerificationSent] = useState(false)
  const [email, setEmail] = useState('')
  const [hidePassword, setHidePassword] = useState(true)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const emailValue = formData.get('email') as string
    const password = formData.get('password') as string

    if (!PASSWORD_REGEX.test(password)) {
      showError(ERROR_MESSAGES.PASSWORD_INVALID, 60000)
      setLoading(false)
      return
    }

    try {
      await signupUser({ name, email: emailValue, password })
      setEmail(emailValue)
      setVerificationSent(true)
    } catch (err: any) {
      const message =
        err?.response?.data?.message || err?.message || ERROR_MESSAGES.SIGNUP_FAILED
      showError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {verificationSent ? (
        <div className="my-10 text-center space-y-4">
          <h2 className="text-lg font-semibold text-white">Check your email</h2>
          <p className="text-sm text-neutral-400">We’ve sent a verification link to</p>
          <p className="text-sm font-medium text-white">{email}</p>
          <p className="text-xs text-neutral-500">
            Click the link to activate your ARIA account.
          </p>
        </div>
      ) : (
        <>
          {/* Custom Google Button */}

          {/* Or separator */}
          <div className="my-4 flex items-center gap-2 text-neutral-500 text-sm">
            <span className="flex-1 h-px bg-neutral-600" />
            <span>or sign up with email</span>
            <span className="flex-1 h-px bg-neutral-600" />
          </div>

          {/* Email/Password Signup Form */}
          <form className="my-5 flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input name="name" id="name" placeholder="Jon Snow" type="text" required />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                name="email"
                id="email"
                placeholder="jonsnow@gmail.com"
                type="email"
                required
              />
            </div>

            <div className="relative">
              <Label htmlFor="password">Password</Label>
              <Input
                name="password"
                id="password"
                placeholder="Password"
                type={hidePassword ? 'password' : 'text'}
                className="pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setHidePassword(prev => !prev)}
                className="absolute right-3 top-6 translate-y-1/2 text-sm text-neutral-400 hover:text-white"
                aria-label={hidePassword ? 'Show password' : 'Hide password'}
              >
                {hidePassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`group/btn relative block h-10 w-full rounded-md 
              bg-zinc-800 shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]
              ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {loading ? 'Signing up...' : 'Sign up →'}
              <BottomGradient />
            </button>

            <div className="my-8 h-px w-full bg-linear-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
          </form>
        </>
      )}
    </>
  )
}

export default SignupForm
