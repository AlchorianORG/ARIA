'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { loginUser } from '@/lib/api/auth'  // centralized API function
import { showError, showSuccess } from '@/lib/toast'
import GoogleLoginButton from './GoogleLoginButton'

const LoginForm = () => {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [hidePassword, setHidePassword] = useState(true)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = await loginUser({ email, password })
      showSuccess('Login successful!')

      // redirect to dashboard or any protected page
      router.push('/dashboard')
    } catch (err: any) {
      showError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm mx-auto mt-20">
        <a href="/">Back to home</a>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="p-2 border rounded"
        />
        <input
          type={hidePassword ? 'password' : 'text'}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="p-2 border rounded"
        />
        <button
          type="button"
          onClick={() => setHidePassword((prev) => !prev)}
          className="text-sm text-blue-500 mb-2"
        >
          {hidePassword ? 'Show Password' : 'Hide Password'}
        </button>
        <button
          type="submit"
          disabled={loading}
          className="p-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <GoogleLoginButton />
    </>
  )
}

export default LoginForm
